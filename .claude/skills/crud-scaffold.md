---
name: crud-scaffold
description: Scaffold a CRUD resource with Next.js App Router + TypeScript. Covers API routes, in-memory storage, validation, and shared form component.
---

# CRUD Scaffold — Next.js App Router

## When to Use

Building a new REST resource (CRUD) with Next.js 14 App Router. Assumes TypeScript, in-memory or SQLite storage, and a simple frontend.

## Instructions

### File Structure

```
src/
  lib/
    types.ts          # Resource interface + Input types
    db.ts             # Storage layer (globalThis singleton for in-memory)
  app/
    api/
      resource/route.ts           # GET list + POST create
      resource/[id]/route.ts      # GET detail + PUT update + DELETE
    resource/
      page.tsx        # List page (client component)
      form.tsx        # Shared create/edit form (client component)
      new/page.tsx    # Create page → renders <Form />
      [id]/page.tsx   # Edit page → fetches data, renders <Form initialData=... />
```

### Critical Patterns

1. **In-Memory Storage: globalThis Singleton** — Next.js dev mode hot-reloads modules. Use `globalThis.__store` to persist across reloads.

2. **API Routes: Always Wrap request.json() in try-catch** — Malformed JSON causes unhandled 500. Return 400 with error message.

3. **PUT Must Mirror POST Validation** — Partial updates must validate non-emptiness for any field that IS present.

4. **Frontend: Always Check res.ok Before Parsing** — If API returns 500/404, `res.json()` gives error object, not expected array. Use `Array.isArray()` guard.

5. **Form: Use finally to Reset Loading State** — If `router.push()` throws, submit button stays disabled forever. Reset in `finally` block.

6. **Date/Week Format: Strict Regex** — `^\d{4}-W\d{2}$` accepts W00/W99. Use `^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$` for ISO weeks W01–W53.

## Output Template

After scaffolding, verify with:

```bash
npx tsc --noEmit   # type check
npm run lint       # ESLint
npm run build      # production build
```

API smoke test:

```bash
# Create
curl -X POST http://localhost:3000/api/resource -H "Content-Type: application/json" \
  -d '{"field1":"value","field2":"value"}'

# List
curl http://localhost:3000/api/resource

# Detail
curl http://localhost:3000/api/resource/<id>

# Update
curl -X PUT http://localhost:3000/api/resource/<id> -H "Content-Type: application/json" \
  -d '{"field1":"updated"}'

# Delete
curl -X DELETE http://localhost:3000/api/resource/<id>

# Validation: missing required
curl -X POST http://localhost:3000/api/resource -H "Content-Type: application/json" -d '{}'

# Validation: invalid JSON
curl -X POST http://localhost:3000/api/resource -H "Content-Type: application/json" -d '{bad}'
```
