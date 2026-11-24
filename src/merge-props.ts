/**
 * 合并内部组件 props：内部配置先放，外层自有值覆盖，保护项直接丢弃。
 *
 * 保护项是复合组件独占的属性（如 `open`、`href`），调用方通过
 * `subComponents` 传入时不得生效，否则会绕过组件自身的状态机。
 */
export const mergeSubProps = <T extends object>(
  inner: Partial<T> | undefined,
  own: T,
  protectedKeys: readonly (keyof T)[] = [],
): T => {
  const extras = Object.fromEntries(
    Object.entries(inner ?? {}).filter(([key]) => !protectedKeys.includes(key as keyof T)),
  ) as Partial<T>;
  return { ...extras, ...own };
};
