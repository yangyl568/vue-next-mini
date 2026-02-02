
import { track, trigger } from "./effect"

const get = createGetter()
function createGetter() {
  return function get(target: object, key: string | symbol, reactiver: object) {
    const res = Reflect.get(target, key, reactiver)

    // 依赖收集
    track(target, key)

    return res
  }
}

const set = createSetter()
function createSetter() {
  return function set(target: object, key: string, value: unknown, reactiver: object) {
    const res = Reflect.set(target, key, value, reactiver)
    // 触发依赖
    trigger(target, key , value)

    return res
  }
}


export const mutableHandlers: ProxyHandler<object> = {
  get,
  set
}