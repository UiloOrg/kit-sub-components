# @uilo/kit-sub-components — 基础库子项目规则

> 共用规则：`docs/agents/core/`、`docs/agents/testing/`；本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：复合组件透传的共享实现，只包含 props/events 合并与保护项策略；不依赖 Vue、DOM 或 Node 能力。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`、`pnpm ci`。

## 强制读取

- `docs/agents/core/架构与仓库.md`
- `docs/agents/core/代码规范.md`
- `docs/agents/core/函数拆分规范.md`
- `docs/agents/testing/测试框架.md`

## 强制红线

- 只做纯函数；不得引入 Vue、DOM、Node 依赖。
- 组件特有清单（内部组件名、可透传项、保护项）留在各组件 `internals.ts`，不得进入本库。
- 合并顺序或保护项语义变更，先改 `docs/uilo-rules/frontend/复合组件透传规范.md` 再改代码。
- 测试只放 `tests/`；不得修改生成文件。
