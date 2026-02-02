type KeyToDepMap = Map<any, ReactiveEffect>
const targetMap = new WeakMap<any, KeyToDepMap>()

export function effect<T = any>(fn: () => T) {
  const _effect = new ReactiveEffect(fn)
  _effect.run()
}

export let activeEffect: ReactiveEffect | undefined

export class ReactiveEffect<T = any> {
  constructor(public fn: () => T) {}

  run() {
    activeEffect = this
    return this.fn()
  }
}

/**
 * 收集依赖
 */
export function track(target: object, key: unknown) {
  console.log('收集依赖', target, key);
  if (!activeEffect) return
  // 指定对象的指定属性
  let depsMap = targetMap.get(target)
  if (!depsMap) {
    depsMap = new Map()
    targetMap.set(target, depsMap)
  }

  depsMap.set(key, activeEffect)
  console.log('targetMap', targetMap);
}

/**
 * 触发依赖
 */
export function trigger(target: object, key: unknown, newValue: unknown) {
  console.log('触发依赖', target, key, newValue);
  const depsMap = targetMap.get(target)
  if(!depsMap) return

  const effect = depsMap.get(key) as ReactiveEffect

  if (!effect) {
    return
  }
  effect.fn()
}
