---
name: team-weekly-report
description: 团队周报系统 — 沉淀的 3 个可复用 Skill
---

# SKILL.md — 团队周报系统沉淀产物

本次任务沉淀了 3 个可复用 Skill，均含 frontmatter（name/description）+ instructions + output 模板。

## 1. crud-scaffold

**文件**: `.claude/skills/crud-scaffold.md`

Scaffold a CRUD resource with Next.js App Router + TypeScript. 覆盖 API 路由、内存存储、校验、共享表单组件。

**核心模式（6 个）：**
1. `globalThis` 单例避免 Next.js 热重载丢数据
2. `request.json()` 必须 try-catch
3. PUT 校验必须镜像 POST
4. 前端 `res.ok` 检查 + `Array.isArray()` 防护
5. Form `finally` 块重置 loading 状态
6. 严格周格式正则 `W(0[1-9]|[1-4]\d|5[0-3])`

## 2. weekly-report-flow

**文件**: `.claude/skills/weekly-report-flow.md`

完整工作流：Plan → 实施约束（≤3 文件/次）→ 验证（真实退出码）→ Subagent 审查 → 修复 → 沉淀。

含验证命令模板和 review findings 输出格式。

## 3. code-review-process

**文件**: `.claude/skills/code-review-process.md`

结构化代码审查流程：独立上下文 subagent → P0/P1/P2 分级 → 修复验证 → 重新审查。

---

## 其他沉淀

| 文件 | 内容 |
|---|---|
| `memory/nextjs-crud-lessons.md` | 7 个关键决策 + 4 个陷阱 + 可复用模式 |
| `docs/retrospective-vibe-coding-comparison.md` | 对比反思：纯 Vibe Coding 会在哪一步翻车 |
| `docs/workflow-retrospective.md` | 工作流复盘总结 |
| `.claude/settings.json` | 三级权限配置（allow/ask/deny） |
