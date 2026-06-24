---
name: crud-scaffold
description: Scaffold a CRUD resource with Next.js App Router + TypeScript. Covers API routes, in-memory storage, validation, and a shared form component. Use when building a new REST resource from scratch.
---

# CRUD Scaffold — Next.js App Router

## When to Use

Building a new REST resource (CRUD) with Next.js 14 App Router. Assumes TypeScript, in-memory or SQLite storage, and a simple frontend.

## File Structure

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

## Critical Patterns

### 1. In-Memory Storage: globalThis Singleton

Next.js dev mode hot-reloads modules on every request. A module-level `const store = new Map()` gets re-initialized, losing all data between requests. Use `globalThis` to persist across reloads:

```typescript
declare global {
  var __store: Map<string, Record> | undefined;
}
function getStore() {
  if (!globalThis.__store) globalThis.__store = new Map();
  return globalThis.__store;
}
```

### 2. API Routes: Always Wrap request.json() in try-catch

A malformed JSON body causes `await request.json()` to throw `SyntaxError`, resulting in an unhandled 500. Always wrap:

```typescript
let body;
try { body = await request.json(); } catch {
  return NextResponse.json({ error: '请求体必须是合法 JSON' }, { status: 400 });
}
```

### 3. PUT Must Mirror POST Validation

POST validates required fields. PUT with partial updates must validate non-emptiness for any field that IS present:

```typescript
if (body.done !== undefined && !body.done) {
  return NextResponse.json({ error: 'done 不能为空' }, { status: 400 });
}
```

### 4. Frontend: Always Check res.ok Before Parsing

If the API returns 500/404, `res.json()` gives an error object, not the expected array. `reports.map()` will crash:

```typescript
const res = await fetch(url);
if (!res.ok) { setReports([]); return; }
const data = await res.json();
setReports(Array.isArray(data) ? data : []);
```

### 5. Form: Use finally to Reset Loading State

If `router.push()` throws after a successful save, the submit button stays disabled forever:

```typescript
try {
  // ... fetch ...
  router.push('/resource');
} catch {
  setError('网络错误');
} finally {
  setSaving(false);
}
```

### 6. Week/Date Format: Strict Regex

`^\d{4}-W\d{2}$` accepts `W00` and `W99`. Use `^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$` for ISO week numbers W01–W53.

## Common Pitfalls

| Pitfall | Symptom | Fix |
|---|---|---|
| `better-sqlite3` on Windows | `node-gyp` fails, missing VS Build Tools | Fall back to in-memory Map |
| `node_modules` committed | 17000+ files in git | Add `.gitignore` with `node_modules/`, `.next/` |
| `tsconfig.json` paths wrong | `Cannot find module '@/lib/...'` | Use `"@/*": ["./src/*"]`, not `"src/*"` |
| Chinese curl params in Git Bash | Filter returns empty | Encoding issue in terminal, not code bug |
| `next build` ENOENT on `.next` cache | Build fails first time | `rm -rf .next && next build` |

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
