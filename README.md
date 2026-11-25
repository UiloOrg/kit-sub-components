# @uilo/kit-sub-components

English | [简体中文](https://github.com/UiloOrg/kit-sub-components/blob/main/README.zh-CN.md)

Shared implementation for composite-component pass-through: merges "inner sub-component config" with the component's own props/events under fixed precedence.

## Usage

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

## Semantics

| Function         | Rule                                                                         |
| ---------------- | ---------------------------------------------------------------------------- |
| `mergeSubProps`  | Inner config first, component's own value wins; inner config only fills gaps |
| `mergeSubEvents` | Inner handler runs first, caller handler second; both run, append only       |

- Precedence: inner component defaults → `subComponents.<key>.props` → component's own value. Attributes the component controls must be set explicitly on the own side; no separate protected-key list is needed.
- Per-component descriptions (inner component name, pass-through props/events/slots) belong to `meta.ts` / TSDoc, not to a standalone manifest file.

## Types

`EventHandlers<E>` maps a `defineEmits` declaration to a typed handler map for `subComponents.*.events`.
