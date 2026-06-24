# 验证退出码证据

> 来源：对话记录中的验证报告（Step 4 完成后 + 修复后）

## 1. 类型检查 / Lint / 构建

| 命令 | 退出码 | 输出片段 |
|---|---|---|
| `npx tsc --noEmit` | **0** | 无输出（无错误） |
| `npm run lint` | **0** | `✔ No ESLint warnings or errors` |
| `npm run build`（首次） | **1** | `Error: ENOENT: no such file or directory, open '...\.next\server\app\_not-found\page.js.nft.json'` |
| `rm -rf .next && npm run build`（重试） | **0** | `✓ Compiled successfully`，7 个页面全部生成 |

**失败用例**：`npm run build` 首次运行因 `.next` 缓存残留导致 ENOENT 错误，清除缓存后通过。这是 Next.js 14 已知问题，非代码缺陷。

## 2. API 测试（15 项）

| # | 测试 | HTTP 状态 | 响应体（关键部分） | 结果 |
|---|---|---|---|---|
| 1 | POST 创建（正常） | 201 | `{"id":"...","author":"张三","week":"2026-W26","done":"...","nextPlan":"...","risk":"","createdAt":"..."}` | ✅ |
| 2 | GET 列表 | 200 | `[{"id":"...","author":"张三",...}]` | ✅ |
| 3 | GET 详情（存在） | 200 | `{"id":"...","author":"张三",...}` | ✅ |
| 4 | GET 详情（不存在） | 404 | `{"error":"周报不存在"}` | ✅ |
| 5 | PUT 更新 | 200 | `{"id":"...","done":"Updated",...}` | ✅ |
| 6 | DELETE 删除 | 200 | `{"success":true}` | ✅ |
| 7 | DELETE 不存在 | 404 | `{"error":"周报不存在"}` | ✅ |
| 8 | GET 列表 + author 筛选（匹配） | 200 | `[{"author":"Alice",...}]` | ✅ |
| 9 | GET 列表 + author 筛选（不匹配） | 200 | `[]` | ✅ |
| 10 | POST 缺 author/week | 400 | `{"error":"author 和 week 必填"}` | ✅ |
| 11 | POST week 格式错误 | 400 | `{"error":"week 格式必须为 YYYY-Www"}` | ✅ |
| 12 | POST 缺 done/nextPlan | 400 | `{"error":"done 和 nextPlan 必填"}` | ✅ |
| 13 | POST 畸形 JSON | 400 | `{"error":"请求体必须是合法 JSON"}` | ✅ |
| 14 | PUT 空 done | 400 | `{"error":"done 不能为空"}` | ✅ |
| 15 | PUT week 格式错误 | 400 | `{"error":"week 格式必须为 YYYY-Www"}` | ✅ |

## 3. 前端页面

| 页面 | 验证方式 | 结果 |
|---|---|---|
| `/reports` | `curl -s http://localhost:3000/reports \| grep "团队周报"` | ✅ 渲染列表页 |
| `/reports/new` | `curl -s http://localhost:3000/reports/new \| grep "新建周报"` | ✅ 渲染表单 |
| `/reports/[id]` | 浏览器访问编辑页 | ✅ 加载数据并渲染表单 |
