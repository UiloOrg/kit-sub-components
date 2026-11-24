import { describe, expect, it } from 'vitest';

import { mergeSubProps } from '../src/merge-props';

interface Props {
  open: boolean;
  label?: string;
  width?: number;
}

describe('mergeSubProps', () => {
  it('外层自有值覆盖内部配置', () => {
    const merged = mergeSubProps<Props>(
      { open: false, label: 'inner', width: 1 },
      {
        open: true,
        label: 'own',
      },
    );

    expect(merged).toEqual({ open: true, label: 'own', width: 1 });
  });

  it('没有内部配置时返回自身值的副本', () => {
    const own: Props = { open: true };

    const merged = mergeSubProps(undefined, own);

    expect(merged).toEqual(own);
    expect(merged).not.toBe(own);
  });

  it('不修改入参', () => {
    const sub: Partial<Props> = { width: 1 };
    const own: Props = { open: false };

    mergeSubProps(sub, own);

    expect(sub).toEqual({ width: 1 });
    expect(own).toEqual({ open: false });
  });
});
