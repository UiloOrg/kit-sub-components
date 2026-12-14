<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# Sub-components pass-through @uilo/kit-sub-components

English | [简体中文](https://github.com/UiloOrg/kit-sub-components/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Shared implementation for composite-component pass-through: merges "inner sub-component config" with the component's own props/events under fixed precedence.

- Category: Commons
- Since: 0.1.2
- Repository: [UiloOrg/kit-sub-components](https://github.com/UiloOrg/kit-sub-components)
- Documentation: [uiloorg.github.io/kit/components/kit-sub-components](https://uiloorg.github.io/kit/components/kit-sub-components)

## Install

```bash
pnpm add @uilo/kit-sub-components
```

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

| Function         | Rule                                                                    |
| ---------------- | ----------------------------------------------------------------------- |
| `mergeSubProps`  | Inner config first, component's own value wins; inner config fills gaps |
| `mergeSubEvents` | Inner handler runs first, caller handler second; both run, append only  |

- Precedence: inner component defaults → `subComponents.<key>.props` → component's own value. Attributes the component controls must be set explicitly on the own side; no separate protected-key list is needed.
- Per-component descriptions (inner component name, pass-through props/events/slots) belong to `meta.ts` / TSDoc, not to a standalone manifest file.

## Types

`EventHandlers<E>` maps a `defineEmits` declaration to a typed handler map for `subComponents.*.events`.

## API

### Functions

#### `mergeSubEvents`

```ts
mergeSubEvents<H extends Record<string, (...args: never[]) => void>>(subEvents: Partial<H> | undefined, ownEvents: Partial<H>): Partial<H>
```

| Parameter   | Type                      | Default | Description |
| ----------- | ------------------------- | ------- | ----------- |
| `subEvents` | `Partial<H> \| undefined` | —       | —           |
| `ownEvents` | `Partial<H>`              | —       | —           |

**Returns**：`Partial<H>`

#### `mergeSubProps`

```ts
mergeSubProps<T extends object>(subProps: Partial<T> | undefined, ownProps: T): T
```

| Parameter  | Type                      | Default | Description |
| ---------- | ------------------------- | ------- | ----------- |
| `subProps` | `Partial<T> \| undefined` | —       | —           |
| `ownProps` | `T`                       | —       | —           |

**Returns**：`T`

### Type definitions

#### `EventHandlers`

```ts
{
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
}
```
