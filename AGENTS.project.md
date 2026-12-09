# @uilo/kit-sub-components — 基础库子项目规则

> 共用规则：`docs/agents/AGENTS.md`；本文件只写差异。

## 差异

- 合并优先级固定为「内部组件默认值 → `subComponents.<key>.props` → 外层自有值」；外层要接管的属性必须在自有值里显式给出。
