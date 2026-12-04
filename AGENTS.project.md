# @uilo/kit-sub-components — 基础库子项目规则

> 共用规则：`docs/agents/core/`、`docs/agents/testing/`、`docs/agents/frontend/`；本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：复合组件透传的共享实现，只做 props/events 合并；不依赖 Vue、DOM 或 Node 能力。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`、`pnpm ci`。

## 强制读取

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）
- `docs/agents/core/架构与仓库.md`
- `docs/agents/core/代码规范.md`
- `docs/agents/core/函数拆分规范.md`
- `docs/agents/testing/测试框架.md`
- `docs/agents/frontend/复合组件透传规范.md`

## 强制红线

- 只做纯函数；不得引入 Vue、DOM、Node 依赖。
- 合并优先级固定为「内部组件默认值 → `subComponents.<key>.props` → 外层自有值」；外层要接管的属性必须在自有值里显式给出。
- 优先级语义变更，先改 `docs/agents/frontend/复合组件透传规范.md` 再改代码。
- 测试只放 `tests/`；不得修改生成文件。
