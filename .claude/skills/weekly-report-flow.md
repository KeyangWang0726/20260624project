---
name: weekly-report-flow
description: Complete workflow for building a team weekly report system with Next.js. Covers planning, implementation constraints, verification, and code review.
---

# Weekly Report System Flow

## When to Use

Building a CRUD application with strict validation rules, following a structured workflow with planning → implementation → verification → review.

## Instructions

### 1. Plan Mode First

Before writing code:
- Read requirements PDF thoroughly
- Identify technical risks (e.g., native module compilation on Windows)
- Prepare fallback strategies (e.g., in-memory instead of SQLite)
- Define file structure and validation rules

### 2. Implementation Constraints

Hard constraints to prevent scope creep:
- **≤3 files modified per response** —超出就停下汇报
- **No unplanned refactoring** —不做计划之外的顺手重构
- **Report after each step** —每完成一步汇报"改了什么、为什么、预期影响"
- **Stop on plan deviation** —发现计划有矛盾先停下说"计划偏差"
- **Run verification each step** —每步改完跑对应的验证命令
- **Ask before destructive commands** —未允许的破坏性命令一律先问

### 3. Verification Checklist

After implementation, verify with real command output:

```bash
# Type check
npx tsc --noEmit

# Lint
npm run lint

# Build
npm run build

# API smoke tests (all 5 endpoints)
curl -X POST http://localhost:3000/api/reports -H "Content-Type: application/json" \
  -d '{"author":"张三","week":"2026-W26","done":"完成任务","nextPlan":"下周计划"}'
curl http://localhost:3000/api/reports
curl http://localhost:3000/api/reports/<id>
curl -X PUT http://localhost:3000/api/reports/<id> -H "Content-Type: application/json" \
  -d '{"done":"更新内容"}'
curl -X DELETE http://localhost:3000/api/reports/<id>

# Validation tests
curl -X POST http://localhost:3000/api/reports -H "Content-Type: application/json" -d '{}'
curl -X POST http://localhost:3000/api/reports -H "Content-Type: application/json" -d '{"author":"张三","week":"2026-W99","done":"test","nextPlan":"test"}'

# Frontend pages
curl -s http://localhost:3000/reports | grep "团队周报"
curl -s http://localhost:3000/reports/new | grep "新建周报"
```

### 4. Subagent Code Review

Spawn independent reviewer with clean context:
- Only provide diff + requirements description
- Do NOT inherit main conversation's implementation rationale
- Request P0/P1/P2 findings with file:line references
- Expect verdict: 可合并 / 修完 P0 再合并 / 需要重做

### 5. Auto Commit

After every change:
```bash
git add -A && git commit -m "描述本次变更内容"
```

## Output Template

### Verification Report Format

```
1. 类型检查：npx tsc --noEmit → [输出片段]
2. Lint：npm run lint → [输出片段]
3. 构建：npm run build → [输出片段]
4. API 测试：
   - POST /api/reports (正常) → [状态码 + 响应]
   - GET /api/reports → [状态码 + 响应]
   - GET /api/reports/<id> → [状态码 + 响应]
   - PUT /api/reports/<id> → [状态码 + 响应]
   - DELETE /api/reports/<id> → [状态码 + 响应]
   - POST 缺字段 → [状态码 + 错误信息]
   - POST 格式错误 → [状态码 + 错误信息]
5. 前端页面：
   - /reports → [是否渲染列表]
   - /reports/new → [是否渲染表单]
   - /reports/<id> → [是否渲染编辑表单]
6. 需求对照：
   - [ ] 需求1
   - [ ] 需求2
7. 无法验证的部分：[列出及原因]
```

### Review Findings Format

```
P0 (必须修复):
- file:line — 问题描述

P1 (建议修复):
- file:line — 问题描述

P2 (可选优化):
- file:line — 问题描述

评级：可合并 / 修完 P0 再合并 / 需要重做
```
