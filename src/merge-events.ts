/**
 * 合并内部事件：内部处理器先执行，调用方处理器随后，两者都执行。
 *
 * 内部处理器承载组件自身的导航/关闭逻辑，不能被调用方传入的
 * `subComponents.*.events` 替换，只能追加。
 */
export const mergeSubEvents = <H extends Record<string, (...args: never[]) => void>>(
  inner: Partial<H> | undefined,
  own: Partial<H>,
): Partial<H> => {
  const result = { ...(inner ?? {}) } as Partial<H>;
  for (const key of Object.keys(own) as (keyof H)[]) {
    const handler = own[key];
    if (!handler) continue;
    const user = inner?.[key];
    result[key] = ((...args: never[]) => {
      handler(...args);
      user?.(...args);
    }) as H[keyof H];
  }
  return result;
};
