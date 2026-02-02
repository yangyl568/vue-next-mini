/**
 * 收集依赖
 */
export function track(target: object, key: unknown) {
console.log('收集依赖', target, key);
}

/**
 * 触发依赖
 */
export function trigger(target: object, key: unknown, newValue: unknown) {
console.log('触发依赖', target, key, newValue);
  
}
