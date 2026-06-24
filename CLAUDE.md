# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**团队周报系统 (Team Weekly Report System)** — see `课题：「团队周报系统」.pdf` for the full requirements document (课题 specification).

## Current State

项目已完成最小可用版本。技术栈：Next.js 14 (App Router) + TypeScript + 内存存储（Map，进程重启数据丢失）。

## Architecture

- **后端 API**: `src/app/api/reports/route.ts`（GET 列表 + POST 创建）和 `src/app/api/reports/[id]/route.ts`（GET/PUT/DELETE）
- **数据层**: `src/lib/db.ts` — 内存存储，使用 `globalThis` 单例避免 Next.js 开发模式热重载丢失数据
- **类型定义**: `src/lib/types.ts` — WeeklyReport 接口
- **前端页面**: `src/app/reports/page.tsx`（列表）、`src/app/reports/form.tsx`（创建/编辑共用表单）、`src/app/reports/new/page.tsx`（新建）、`src/app/reports/[id]/page.tsx`（编辑）
- **路径别名**: `@/*` → `./src/*`（在 tsconfig.json 中配置）

## Commands

```bash
npm run dev      # 启动开发服务器 (http://localhost:3000)
npm run build    # 生产构建
npm run lint     # ESLint 检查
npx tsc --noEmit # TypeScript 类型检查
```

## Validation Rules

- `author` 和 `week` 必填
- `week` 格式必须为 `YYYY-Www`（如 `2026-W26`），正则 `^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$`（W01–W53）
- `done` 和 `nextPlan` 必填
- `risk` 可选，默认为空字符串

## Working with the Requirements PDF

The requirements document is a PDF file. To read it, use the `Read` tool with the `pages` parameter (e.g. `pages: "1-5"`, max 20 pages per request). Always consult the PDF before making design decisions — it contains the authoritative feature list and constraints.

## Language

The project requirements and documentation are in Chinese (简体中文). Code comments, commit messages, and user-facing strings should follow whatever convention is specified in the requirements PDF. When in doubt, default to Chinese for user-facing content and English for code identifiers.

## Auto Commit

每次对代码、配置或文档做出变更后，自动执行 `git add -A && git commit`。提交信息应简明描述本次变更内容，使用中文。
