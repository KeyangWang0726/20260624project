# 对比反思：纯 Vibe Coding 会在哪一步翻车

回顾这次项目，如果跳过流程直接 vibe coding，至少会在 **4 个地方卡死**：

## 1. 依赖安装阶段

直接 `npm install better-sqlite3`，Windows 上 `node-gyp` 报错缺 VS Build Tools。没有 Plan mode 提前识别风险，会花 30 分钟搜 Stack Overflow 装编译环境，而不是果断降级到内存存储。

## 2. 第一个 API 调通后

`const store = new Map()` 在模块顶层，Next.js 热重载后数据丢失。POST 成功但 GET 返回 404。没有 subagent review 交叉审查，这个 Next.js 特有的坑会反复调试到怀疑人生。

## 3. "能跑就行"阶段

PUT 不校验 `done`/`nextPlan` 空字符串、`request.json()` 没 try-catch、前端不检查 `res.ok`。这三个 P0 问题在 happy path 下全部隐形，直到用户输入 `{bad}` 或 API 返回 500 时页面白屏。

## 4. 提交阶段

没有 `.gitignore`，17000 个 `node_modules` 文件进 git；`tsconfig.json` 路径别名写错，`@/lib/db` 找不到模块。

## 结论

流程的价值不是限制速度，而是把「必然踩的坑」从调试阶段前移到规划阶段。这次省下的返工时间远超写计划和等 review 的时间。
