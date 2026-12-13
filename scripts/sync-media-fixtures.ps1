#Requires -Version 5.1
<#
.SYNOPSIS
  Download BATCH-13 dev media fixtures into apps/api/public/media (MEDIA-ASSET-POLICY paths).
#>
Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$root = git rev-parse --show-toplevel 2>$null
if (-not $root) { $root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path }

$base = Join-Path $root "apps/api/public/media/muladhara/01/principiante"
$dirs = @(
    (Join-Path $base "image/v1"),
    (Join-Path $base "audio/v1"),
    (Join-Path $base "video/v1")
)
foreach ($d in $dirs) { New-Item -ItemType Directory -Force -Path $d | Out-Null }

$downloads = @(
    @{
        Url  = "https://interactive-examples.mdn.mozilla.net/media/cc0-images/grapefruit-slice-332-332.jpg"
        Path = Join-Path $base "image/v1/cover.jpg"
    },
    @{
        Url  = "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3"
        Path = Join-Path $base "audio/v1/intro.mp3"
    },
    @{
        Url  = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        Path = Join-Path $base "video/v1/sample.mp4"
    }
)

foreach ($item in $downloads) {
    Write-Host "GET $($item.Url) -> $($item.Path)"
    curl.exe -fsSL -o $item.Path $item.Url
}

Write-Host "Done. Start API and open http://localhost:3000/media/muladhara/01/principiante/image/v1/cover.jpg"