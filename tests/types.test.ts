import { describe, expectTypeOf, it } from 'vitest';

import type { EventHandlers } from '../src/types';

describe('EventHandlers', () => {
  it('处理器参数来自 emits 声明', () => {
    interface Emits {
      change: [value: string];
      opened: [];
    }

    const handlers: EventHandlers<Emits> = {
      change: (value) => {
        expectTypeOf(value).toEqualTypeOf<string>();
      },
      opened: () => undefined,
    };

    expectTypeOf(handlers.change).toEqualTypeOf<((value: string) => void) | undefined>();
    expectTypeOf(handlers.opened).toEqualTypeOf<(() => void) | undefined>();
  });
});
