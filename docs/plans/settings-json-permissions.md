# Plan: 配置 .claude/settings.json 三级权限

## Context

当前项目已有 `.claude/settings.local.json`（记录会话中逐条积累的具体命令权限），但缺少项目级 `settings.json` 做通用三级权限分类。需要基于本次任务实际用到的命令模式，配置 allow/ask/deny 三级权限，让后续开发更高效且安全。

## 设计原则

- **allow** — 读操作 + 常规开发命令，无需确认直接执行
- **ask** — 有副作用但可恢复的操作，需用户确认
- **deny** — 不可逆的破坏性操作，永远禁止

## 修改内容

**新建文件**: `.claude/settings.json`

```json
{
  "permissions": {
    "allow": [
      "Read",
      "Glob",
      "Grep",
      "Edit",
      "Write",
      "Bash(npx tsc --noEmit)",
      "Bash(npm run *)",
      "Bash(npm install *)",
      "Bash(npm uninstall *)",
      "Bash(npx next *)",
      "Bash(git status)",
      "Bash(git diff *)",
      "Bash(git log *)",
      "Bash(git add *)",
      "Bash(git commit *)",
      "Bash(git branch *)",
      "Bash(git checkout *)",
      "Bash(git pull)",
      "Bash(git push)",
      "Bash(git rm *)",
      "Bash(ls *)",
      "Bash(cat *)",
      "Bash(head *)",
      "Bash(tail *)",
      "Bash(pwd)",
      "Bash(curl *)",
      "Bash(mkdir *)",
      "Bash(cp *)",
      "Bash(mv *)",
      "Bash(touch *)",
      "Bash(wc *)",
      "Bash(sort *)",
      "Bash(uniq *)",
      "Bash(diff *)",
      "Bash(file *)",
      "Bash(which *)",
      "Bash(echo *)"
    ],
    "ask": [
      "Bash(rm *)",
      "Bash(rmdir *)",
      "Bash(git reset *)",
      "Bash(git rebase *)",
      "Bash(git merge *)",
      "Bash(git clean *)",
      "Bash(npm publish *)",
      "Bash(npx create-next-app *)",
      "Bash(npx rimraf *)",
      "Bash(taskkill *)",
      "Bash(kill *)"
    ],
    "deny": [
      "Bash(rm -rf /)",
      "Bash(rm -rf ~)",
      "Bash(rm -rf node_modules)",
      "Bash(git push --force)",
      "Bash(git push -f)",
      "Bash(git reset --hard)",
      "Bash(git clean -fdx)",
      "Bash(* | sh)",
      "Bash(* | bash)"
    ]
  }
}
```

### 三级分类说明

| 级别 | 策略 | 典型命令 |
|---|---|---|
| **allow** | 无副作用或常规开发 | Read/Glob/Grep/Edit/Write、tsc/lint/build/dev、git add/commit/push、curl 测试、文件查看 |
| **ask** | 有副作用但可恢复 | rm（可 git checkout 恢复）、git reset/rebase（可 reflog 恢复）、taskkill（可重启） |
| **deny** | 不可逆破坏 | rm -rf 根目录、force push、reset --hard、管道执行远程脚本 |

### 与 settings.local.json 的关系

- `settings.local.json` 是会话级记录（已有 29 条具体 curl 命令），保留不动
- `settings.json` 是项目级通用规则，用通配符覆盖，更简洁
- Claude Code 合并两个文件，`deny` 优先级最高

## 验证

1. 确认文件写入成功：`cat .claude/settings.json`
2. 测试 allow：`Read` / `Bash(git status)` 应直接执行
3. 测试 ask：`Bash(rm test.txt)` 应弹出确认
4. 测试 deny：`Bash(rm -rf node_modules)` 应被拒绝
