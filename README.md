# @uilo/kit-sub-components

简体中文 | [English](https://github.com/UiloOrg/kit-sub-components/blob/main/README.en.md)

复合组件透传的共享实现：把「内部子组件配置」与「组件自身 props/events」按固定优先级合并。

## 使用

```ts
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';

const merged = mergeSubProps(props.subComponents?.link?.props, {
  href,
  target,
  rel,
  variant,
  underline,
  disabled,
});

const events = mergeSubEvents(props.subComponents?.link?.events, {
  click: (event: MouseEvent) => void navigate(event),
});
```

## 语义

| 函数             | 规则                                                         |
| ---------------- | ------------------------------------------------------------ |
| `mergeSubProps`  | 内部配置在前，组件自身值覆盖；外层未写的属性才走内部配置     |
| `mergeSubEvents` | 内部处理器先执行，调用方处理器随后；两者都执行、只追加不替换 |

- 优先级：内部组件默认值 → `subComponents.<key>.props` → 外层自有值；外层要接管的属性必须显式给出，不需要额外的保护项清单。
- 组件特有的内部组件名、可透传 props/events/slots 说明属于文档口径，写在组件 `meta.ts` / TSDoc，不再维护独立清单文件。

## 类型

`EventHandlers<E>` 把 `defineEmits` 的声明映射为同名处理函数集合，用于 `subComponents.*.events` 的类型约束。
