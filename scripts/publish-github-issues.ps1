#Requires -Version 5.1
<#
.SYNOPSIS
  Create GitHub issues from docs/issues/BATCH-NN.md sections (BATCH-NN-ISSUE-XX).

.PARAMETER IssueDocument
  Path to BATCH-NN.md (e.g. docs/issues/BATCH-05.md).

.PARAMETER Manifest
  Path to manifest.BATCH-NN.json; uses issueDocument (and optional repo).

.PARAMETER Repo
  owner/name. Default: current repo from gh or manifest.

.PARAMETER DryRun
  Print actions without calling gh or writing files.
#>
param(
    [string] $IssueDocument = "",

    [string] $Manifest = "",

    [string] $Repo = "",

    [switch] $DryRun
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

function Resolve-Repo {
    param([string] $Explicit)
    if ($Explicit) { return $Explicit }
    $json = gh repo view --json nameWithOwner 2>$null
    if (-not $json) { throw "Could not resolve GitHub repo. Pass -Repo or run from a git repo with gh configured." }
    $obj = $json | ConvertFrom-Json
    return $obj.nameWithOwner
}

function Resolve-IssuePath {
    param([string] $Path)
    $full = $Path
    if (-not [System.IO.Path]::IsPathRooted($Path)) {
        $root = git rev-parse --show-toplevel 2>$null
        if ($root) { $full = Join-Path $root $Path }
    }
    if (-not (Test-Path -LiteralPath $full)) { throw "Issue document not found: $full" }
    return (Resolve-Path -LiteralPath $full).Path
}

function Get-IssuesFromMarkdown {
    param([string] $Raw)
    $list = [System.Collections.Generic.List[object]]::new()
    $pattern = '(?ms)^## (BATCH-\d+-ISSUE-\d+ .+?)\r?\n(.*?)(?=^## |\z)'
    foreach ($m in [regex]::Matches($Raw, $pattern)) {
        $heading = $m.Groups[1].Value.Trim()
        $section = $m.Groups[2].Value.Trim()
        if ($heading -notmatch '^BATCH-(\d+)-ISSUE-(\d+)\s+(.+)$') { continue }
        $issueNum = $matches[2].PadLeft(2, '0')
        $list.Add([pscustomobject]@{
                Id          = "BATCH-$($matches[1])-ISSUE-$issueNum"
                TitleSuffix = $matches[3].Trim()
                FullHeading = $heading
                SectionBody = $section
            })
    }
    return @($list.ToArray())
}

function Test-SectionPublished {
    param([string] $SectionBody)
    return $SectionBody -match '(?m)^- GitHub:\s*https://github\.com/'
}

function Get-ExistingGhIssue {
    param(
        [string] $RepoName,
        [string] $IssueId
    )
    $search = "${IssueId} in:title"
    $json = gh issue list --repo $RepoName --search $search --state all --limit 5 --json "number,url,title"
    if (-not $json) { return $null }
    $items = $json | ConvertFrom-Json
    foreach ($item in $items) {
        if ($item.title -like "*$IssueId*") { return $item }
    }
    return $null
}

function Build-IssueBody {
    param(
        [string] $RepoName,
        [string] $RepoRelPath,
        [string] $IssueId,
        [string] $SectionBody
    )
    $branch = git rev-parse --abbrev-ref HEAD 2>$null
    if (-not $branch) { $branch = "main" }
    $repoRel = $RepoRelPath -replace '\\', '/'
    $sourceUrl = "https://github.com/$RepoName/blob/$branch/$repoRel"
    $header = @"
Tracking ID: $IssueId

Source of truth: [$repoRel]($sourceUrl)

---

"@
    return ($header + $SectionBody).TrimEnd()
}

function Add-GitHubLineToSection {
    param(
        [string] $Raw,
        [string] $IssueId,
        [string] $Url
    )
    $escaped = [regex]::Escape($IssueId)
    $pattern = "(?ms)^(## $escaped [^\r\n]*\r?\n(?:(?!^## ).*\r?\n)*?^- Depends on: [^\r\n]*\r?\n)(?!- GitHub:)"
    if ($Raw -notmatch $pattern) {
        throw "Could not insert GitHub URL for section $IssueId (missing heading or Depends on)."
    }
    return [regex]::Replace($Raw, $pattern, ('${1}' + "- GitHub: $Url`n"), 1)
}

function Set-PublicationPublished {
    param([string] $Raw)
    $out = $Raw -replace '(?m)^- Publication: pending\s*$', '- Publication: published'
    $out = $out -replace '(?m)^- Publication: pending\s*$', '- Publication: published'
    if ($out -match '(?ms)(## Record\r?\n.*?- Operation:.*\r?\n)- Publication: pending') {
        $out = [regex]::Replace($out, '(?ms)(## Record\r?\n.*?- Operation:.*\r?\n)- Publication: pending', '${1}- Publication: published')
    }
    return $out
}

if ($Manifest) {
    $manifestPath = Resolve-IssuePath -Path $Manifest
    $manifestRaw = [System.IO.File]::ReadAllText($manifestPath, [System.Text.UTF8Encoding]::new($false))
    $manifest = $manifestRaw | ConvertFrom-Json
    if ($manifest.issueDocument) { $IssueDocument = $manifest.issueDocument }
    if (-not $Repo -and $manifest.repo) { $Repo = $manifest.repo }
}
if (-not $IssueDocument) {
    throw "Specify -IssueDocument docs/issues/BATCH-NN.md or -Manifest docs/issues/manifest.BATCH-NN.json"
}

$issuePath = Resolve-IssuePath -Path $IssueDocument
$repoName = Resolve-Repo -Explicit $Repo
$gitRoot = (git rev-parse --show-toplevel).TrimEnd('\', '/')
$repoRelPath = $issuePath.Substring($gitRoot.Length).TrimStart('\', '/')

$raw = [System.IO.File]::ReadAllText($issuePath, [System.Text.UTF8Encoding]::new($false))
$issues = @(Get-IssuesFromMarkdown -Raw $raw)
if ($issues.Count -eq 0) {
    throw "No BATCH-NN-ISSUE-XX sections found in $repoRelPath"
}

$results = @()
$updated = $raw

foreach ($issue in $issues) {
    $issueId = $issue.Id

    if (Test-SectionPublished -SectionBody $issue.SectionBody) {
        $existingUrl = [regex]::Match($issue.SectionBody, '(?m)^- GitHub:\s*(\S+)').Groups[1].Value
        $results += [pscustomobject]@{ id = $issueId; url = $existingUrl; action = "skipped" }
        continue
    }

    $remote = Get-ExistingGhIssue -RepoName $repoName -IssueId $issueId
    if ($remote) {
        $updated = Add-GitHubLineToSection -Raw $updated -IssueId $issueId -Url $remote.url
        $results += [pscustomobject]@{ id = $issueId; url = $remote.url; action = "linked" }
        continue
    }

    $title = "${issueId}: $($issue.TitleSuffix)"
    $body = Build-IssueBody -RepoName $repoName -RepoRelPath $repoRelPath -IssueId $issueId -SectionBody $issue.SectionBody

    if ($DryRun) {
        Write-Host "[dry-run] would create: $title"
        $results += [pscustomobject]@{ id = $issueId; url = ""; action = "dry-run" }
        continue
    }

    $tmp = [System.IO.Path]::GetTempFileName()
    try {
        [System.IO.File]::WriteAllText($tmp, $body, [System.Text.UTF8Encoding]::new($false))
        $url = gh issue create --repo $repoName --title $title --body-file $tmp
    }
    finally {
        Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue
    }

    if (-not $url) { throw "gh issue create failed for $issueId" }
    $updated = Add-GitHubLineToSection -Raw $updated -IssueId $issueId -Url $url.Trim()
    $results += [pscustomobject]@{ id = $issueId; url = $url.Trim(); action = "created" }
}

if (-not $DryRun) {
    $updated = Set-PublicationPublished -Raw $updated
    [System.IO.File]::WriteAllText($issuePath, $updated, [System.Text.UTF8Encoding]::new($false))
}

$results | ConvertTo-Json -Compress