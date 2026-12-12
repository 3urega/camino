# OpenAPI export (BATCH-05 spike)

With the API running locally, fetch the generated document:

```bash
curl -s http://localhost:3000/docs-json -o openapi-spike-snapshot.json
```

Verify the JSON includes paths under `/spike/items` with `get` and `post` operations and schemas for `SpikeItemDto` / `CreateSpikeItemDto`.

Committed snapshot: if `openapi-spike-snapshot.json` is present alongside this file, it was captured from a local run after ISSUE-01 implementation.