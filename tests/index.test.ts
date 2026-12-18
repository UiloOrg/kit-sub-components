import { describe, expect, it, vi } from 'vitest';

import { mergeSubEvents, mergeSubProps } from '../src';

describe('入口导出', () => {
  it('导出复合组件透传工具', () => {
    expect(mergeSubProps({ open: false }, { open: true })).toEqual({ open: true });

    const own = vi.fn();
    const sub = vi.fn();
    const merged = mergeSubEvents({ opened: sub }, { opened: own });
    merged.opened?.();
    expect(own).toHaveBeenCalledOnce();
    expect(sub).toHaveBeenCalledOnce();
  });
});
