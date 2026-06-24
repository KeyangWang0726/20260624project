# Subagent Review Findings

> 来源：对话记录中 subagent reviewer 输出

## P0（必须修复）

### 1. PUT 缺少 done/nextPlan 非空校验
**位置**: `src/app/api/reports/[id]/route.ts`
**问题**: PUT 允许空字符串覆盖 `done`/`nextPlan`，破坏数据完整性。POST 校验了必填字段，但 PUT 的 partial update 没有对已传入的字段做非空校验。
**修复**: 添加字段级非空校验：
```typescript
if (body.done !== undefined && !body.done) {
  return NextResponse.json({ error: 'done 不能为空' }, { status: 400 });
}
if (body.nextPlan !== undefined && !body.nextPlan) {
  return NextResponse.json({ error: 'nextPlan 不能为空' }, { status: 400 });
}
```

### 2. request.json() 无 try-catch
**位置**: `src/app/api/reports/route.ts`、`src/app/api/reports/[id]/route.ts`
**问题**: 畸形 JSON body 导致 `await request.json()` 抛出 `SyntaxError`，返回无意义的 500 错误，而非 400。
**修复**: 包裹 try-catch：
```typescript
let body;
try { body = await request.json(); } catch {
  return NextResponse.json({ error: '请求体必须是合法 JSON' }, { status: 400 });
}
```

## P1（建议修复）

### 1. 周格式正则过于宽松
**位置**: `src/lib/db.ts`、`src/app/reports/form.tsx`
**问题**: `^\d{4}-W\d{2}$` 接受 `W00` 和 `W99`，ISO 周编号应为 W01–W53。
**修复**: 改为 `^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$`

### 2. 前端无 res.ok 检查
**位置**: `src/app/reports/page.tsx`
**问题**: API 返回 500/404 时，`res.json()` 返回错误对象而非数组，`reports.map()` 导致页面崩溃。
**修复**: 添加 `res.ok` 检查和 `Array.isArray()` 防护。

### 3. Form saving 状态未在 finally 中重置
**位置**: `src/app/reports/form.tsx`
**问题**: 如果 `router.push()` 抛出异常，`saving` 保持 `true`，提交按钮永久禁用。
**修复**: 将 `setSaving(false)` 移至 `finally` 块。

### 4. risk 类型应为可选
**位置**: `src/lib/types.ts`
**问题**: `CreateReportInput` 中 `risk` 被 `Omit` 排除后未重新添加为可选字段，导致类型不匹配。
**修复**: `Omit<WeeklyReport, 'id' | 'createdAt' | 'risk'> & { risk?: string }`

## P2（可选优化）

### 1. 前端页面使用 inline style
**位置**: `src/app/reports/page.tsx`、`src/app/reports/form.tsx`
**问题**: 大量 inline style 不利于维护，建议使用 CSS Module 或 Tailwind。
**建议**: MVP 阶段可接受，后续重构时改进。

## 评级

**修完 P0 再合并**

> 所有 P0 和 P1 已在提交 `bb5548a` 中修复并验证通过。
