# @uilo/kit-sub-components

Shared implementation for composite-component pass-through: merges "inner sub-component config" with the component's own props/events under fixed precedence.

## Usage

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

## Semantics

| Function         | Rule                                                                        |
| ---------------- | --------------------------------------------------------------------------- |
| `mergeSubProps`  | Inner config first, component's own value wins; protected keys are dropped   |
| `mergeSubEvents` | Inner handler runs first, caller handler second; both run, append only      |

- Protected keys come from each component's `internals.ts`: attributes the composite owns (e.g. `open`, `href`) and the caller must not override.
- Per-component manifests (inner component name, pass-through props/events/slots, protected keys) stay in the component repo.

## Types

`EventHandlers<E>` maps a `defineEmits` declaration to a typed handler map for `subComponents.*.events`.
