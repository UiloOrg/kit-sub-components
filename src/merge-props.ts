/**
 * 合并内部组件 props：内部配置在前，外层自有值覆盖，外层此时已含组件自身 props 的计算结果。
 *
 * 优先级从低到高为「内部组件默认值 → `subComponents.<key>.props` → 外层自有值」，
 * 因此外层接管的属性天然不会被内部配置覆盖，不需要额外的保护项清单。
 */
export const mergeSubProps = <T extends object>(
  subProps: Partial<T> | undefined,
  ownProps: T,
): T => ({ ...(subProps ?? {}), ...ownProps });
