/** 事件处理器映射：把 emits 声明转换为同名处理函数的可选集合。 */
export type EventHandlers<E> = {
  [K in keyof E]?: (...args: E[K] extends unknown[] ? E[K] : never) => void;
};
