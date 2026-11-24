# @uilo/kit-sub-components

复合组件透传的共享实现：把「内部子组件配置」与「组件自身 props/events」按固定优先级合并。

## 使用

```ts
import { mergeSubEvents, mergeSubProps } from '@uilo/kit-sub-components';

const merged = mergeSubProps(
  props.subComponents?.link?.props,
  { href, target, rel, variant, underline, disabled },
  internals.link.protectedProps,
);

const events = mergeSubEvents(props.subComponents?.link?.events, {
  click: (event: MouseEvent) => void navigate(event),
});
```

## 语义

| 函数              | 规则                                                         |
| ----------------- | ------------------------------------------------------------ |
| `mergeSubProps`   | 内部配置在前，组件自身值覆盖；保护项从内部配置中丢弃         |
| `mergeSubEvents`  | 内部处理器先执行，调用方处理器随后；两者都执行、只追加不替换 |

- 保护项由各组件的 `internals.ts` 提供，是「外层独占」的属性（如 `open`、`href`），不随本库维护。
- 组件特有清单（内部组件名、可透传 props/events/slots、保护项）留在组件仓，不要放进这里。

## 类型

`EventHandlers<E>` 把 `defineEmits` 的声明映射为同名处理函数集合，用于 `subComponents.*.events` 的类型约束。
