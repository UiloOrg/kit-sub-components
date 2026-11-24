import { describe, expect, it, vi } from 'vitest';

import { mergeSubEvents } from '../src/merge-events';

interface Events {
  close: (reason: string) => void;
  opened: () => void;
}

describe('mergeSubEvents', () => {
  it('内部处理器先于调用方处理器执行', () => {
    const calls: string[] = [];
    const merged = mergeSubEvents<Events>(
      { close: (reason) => calls.push(`inner:${reason}`) },
      { close: (reason) => calls.push(`user:${reason}`) },
    );

    merged.close?.('escape');

    expect(calls).toEqual(['inner:escape', 'user:escape']);
  });

  it('只有内部处理器时保持原样', () => {
    const inner = vi.fn();
    const merged = mergeSubEvents<Events>({ opened: inner }, {});

    merged.opened?.();

    expect(inner).toHaveBeenCalledOnce();
  });

  it('只有调用方处理器时仍执行', () => {
    const user = vi.fn();
    const merged = mergeSubEvents<Events>(undefined, { opened: user });

    merged.opened?.();

    expect(user).toHaveBeenCalledOnce();
  });

  it('未声明的事件不生成空处理器', () => {
    const merged = mergeSubEvents<Events>({ opened: vi.fn() }, {});

    expect(Object.keys(merged)).toEqual(['opened']);
  });
});
