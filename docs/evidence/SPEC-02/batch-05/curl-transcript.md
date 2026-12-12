# BATCH-05-ISSUE-01 — curl transcript (local)

Prerequisites: PostgreSQL via Docker (`pnpm db:up` from repo root), API running (`pnpm dev:api` or `pnpm --filter @camino/api dev`).

Base URL: `http://localhost:3000` (or `API_PORT` if set).

## GET items (empty)

```http
GET /spike/items HTTP/1.1
Host: localhost:3000
```

```bash
curl -s http://localhost:3000/spike/items
```

Expected: `[]`

## POST item

```bash
curl -s -X POST http://localhost:3000/spike/items \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"hello spike\"}"
```

Expected: JSON with `id`, `message`, `createdAt`.

## GET items (after POST)

```bash
curl -s http://localhost:3000/spike/items
```

Expected: array with one element matching the POST response.

## Health + database (stack check)

```bash
curl -s http://localhost:3000/health
```

Expected: `database: "up"` when Postgres is reachable.

## Swagger UI

Open `http://localhost:3000/docs` and confirm **spike** tag lists `GET /spike/items` and `POST /spike/items`.