import { mutableHandlers } from "./baseHandlers"

export const reactiveMap = new WeakMap<object, any>()

export function reactive(target: object) {
  return createReactiveObject(target, mutableHandlers, reactiveMap)
}

function createReactiveObject(
  target: object,
  baseHandlers: ProxyHandler<any>,
  proxyMap: WeakMap<object, any>
) {
  // 首先读取缓存中是否存在，存在则直接返回即可
  const existProxy = proxyMap.get(target)
  if (existProxy) {
    return existProxy
  }
  // 不存在 则创建Proxy，并且 放到 Map 缓存中
  const proxy = new Proxy(target, baseHandlers)
  proxyMap.set(target, proxy)
  return proxy
}
