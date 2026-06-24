---
name: code-review-process
description: Structured code review process using subagent with independent context. Produces P0/P1/P2 findings with verification.
---

# Code Review Process

## When to Use

After completing a feature or significant change, before marking as complete. Ensures independent review catches issues the implementer missed.

## Instructions

### 1. Prepare Review Context

Create a clean context for the reviewer:
- Git diff of changes
- Requirements description (from PDF or plan)
- List of files modified

**Do NOT include:**
- Main conversation's implementation rationale
- Assumptions made during development
- Justifications for design choices

### 2. Spawn Subagent Reviewer

Use Agent tool with:
- Clean messages array (only diff + requirements)
- Prompt: "Review this diff against requirements. Output P0/P1/P2 findings with file:line. Give verdict: 可合并 / 修完 P0 再合并 / 需要重做"

### 3. Review Finding Categories

**P0 (必须修复):**
- Data corruption risks (missing validation, unsafe updates)
- Security vulnerabilities (unhandled errors, injection risks)
- Broken core functionality (API endpoints fail, pages crash)

**P1 (建议修复):**
- Defensive coding gaps (missing error handling, edge cases)
- Inconsistent validation (POST validates but PUT doesn't)
- Poor error messages (generic 500 instead of specific 400)

**P2 (可选优化):**
- Code style improvements
- Performance optimizations
- Better type definitions

### 4. Execute Fixes

For each finding:
1. Read the file:line referenced
2. Understand the issue
3. Apply minimal fix
4. Verify with relevant test/command
5. Commit with message referencing the finding

### 5. Re-Review (Optional)

If P0 findings were critical, spawn another reviewer to verify fixes.

## Output Template

### Review Request

```
请审查以下 diff，对照需求文档检查实现。

## Diff
[git diff output]

## 需求
[requirements summary]

## 修改的文件
- file1.ts
- file2.tsx

输出 P0/P1/P2 分级 findings，每条带 file:line。
最后给一行评级：可合并 / 修完 P0 再合并 / 需要重做
```

### Review Response Format

```
## P0 (必须修复)

### 1. PUT 缺少 done/nextPlan 校验
**位置**: src/app/api/reports/[id]/route.ts:23
**问题**: PUT 允许空字符串覆盖 done/nextPlan，破坏数据完整性
**建议**: 添加非空校验
```typescript
if (body.done !== undefined && !body.done) {
  return NextResponse.json({ error: 'done 不能为空' }, { status: 400 });
}
```

## P1 (建议修复)

### 1. request.json() 无 try-catch
**位置**: src/app/api/reports/route.ts:15
**问题**: 畸形 JSON 导致未捕获 500
**建议**: 包裹 try-catch 返回 400

## P2 (可选优化)

### 1. 周格式正则过于宽松
**位置**: src/lib/db.ts:8
**问题**: `W\d{2}` 接受 W00/W99
**建议**: 改为 `W(0[1-9]|[1-4]\d|5[0-3])`

## 评级

修完 P0 再合并
```

### Fix Commit Message

```
修复 P0: PUT 添加 done/nextPlan 非空校验

- src/app/api/reports/[id]/route.ts: 添加字段校验
- 测试: curl -X PUT ... -d '{"done":""}' → 400
```
