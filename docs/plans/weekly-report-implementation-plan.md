# 实现计划：最小可用「团队周报系统」

> 来源：Plan mode 输出（对话记录 line ~64）

## 1. 需求理解（一句话）

用 Next.js 全栈（App Router + TypeScript + SQLite/内存存储）实现一个 WeeklyReport 资源的 CRUD 系统：后端 5 个 REST API（列表/详情/创建/更新/删除，列表支持 author 筛选），前端 1 个列表页 + 1 个编辑表单（创建/编辑共用），author 和 week 必填，week 格式 YYYY-Www。

## 2. 文件清单（精确到路径）

| 文件路径 | 说明 |
|---|---|
| `package.json` | 项目依赖和脚本（新建） |
| `tsconfig.json` | TypeScript 配置（新建） |
| `next.config.js` | Next.js 配置（新建） |
| `.eslintrc.json` | ESLint 配置（新建） |
| `src/lib/types.ts` | WeeklyReport 类型定义（新建） |
| `src/lib/db.ts` | SQLite/内存存储层（新建） |
| `src/app/api/reports/route.ts` | GET 列表 + POST 创建（新建） |
| `src/app/api/reports/[id]/route.ts` | GET 详情 + PUT 更新 + DELETE 删除（新建） |
| `src/app/reports/page.tsx` | 列表页（新建） |
| `src/app/reports/form.tsx` | 创建/编辑共用表单组件（新建） |
| `src/app/reports/[id]/page.tsx` | 编辑页（新建） |
| `src/app/layout.tsx` | 根布局（新建） |
| `src/app/page.tsx` | 首页重定向（新建） |
| `CLAUDE.md` | 更新项目地图（已有，需修改） |

## 3. 最小实现路径（5 步）

**Step 1 — 项目脚手架**
- 创建 `package.json`、`tsconfig.json`、`next.config.js`、`.eslintrc.json`
- 执行 `npm install`

**Step 2 — 数据层**
- `src/lib/types.ts` — WeeklyReport 类型定义
- `src/lib/db.ts` — SQLite/内存存储层，CRUD 函数 + week 格式校验

**Step 3 — API 路由**
- `src/app/api/reports/route.ts` — GET 列表 + POST 创建
- `src/app/api/reports/[id]/route.ts` — GET 详情 + PUT 更新 + DELETE 删除

**Step 4 — 前端页面**
- `src/app/reports/page.tsx` — 列表页
- `src/app/reports/form.tsx` — 创建/编辑共用表单
- `src/app/reports/new/page.tsx` — 新建页
- `src/app/reports/[id]/page.tsx` — 编辑页

**Step 5 — 验证**
- 启动开发服务器，curl 测试 5 个 API 端点

## 4. 3 个最可能失败的点

1. **better-sqlite3 原生模块编译失败** — Windows 环境缺少 Visual Studio C++ Build Tools，`node-gyp` 报错。缓解方案：降级为纯内存存储（Map），不依赖原生模块。
2. **Next.js 开发模式热重载丢失内存数据** — 模块级 `const store = new Map()` 在每次请求时重新初始化。缓解方案：使用 `globalThis.__store` 单例模式。
3. **tsconfig.json 路径别名配置错误** — `"src/*": ["./src/*"]` 导致 `@/lib/db` 找不到模块。缓解方案：使用 `"@/*": ["./src/*"]`。

## 5. 验证命令（三条）

```bash
npx tsc --noEmit    # TypeScript 类型检查
npm run lint        # ESLint 检查
npm run build       # 生产构建
```
