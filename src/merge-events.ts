/**
 * 合并内部事件：组件自身处理器先执行，调用方通过 `subComponents` 追加的处理器随后，两者都执行。
 *
 * 自身处理器承载组件状态机（导航、关闭等），只能被追加、不能被调用方替换。
 */
export const mergeSubEvents = <H extends Record<string, (...args: never[]) => void>>(
  subEvents: Partial<H> | undefined,
  ownEvents: Partial<H>,
): Partial<H> => {
  const result = { ...(subEvents ?? {}) } as Partial<H>;
  for (const key of Object.keys(ownEvents) as (keyof H)[]) {
    const own = ownEvents[key];
    if (!own) continue;
    const sub = subEvents?.[key];
    result[key] = ((...args: never[]) => {
      own(...args);
      sub?.(...args);
    }) as H[keyof H];
  }
  return result;
};
