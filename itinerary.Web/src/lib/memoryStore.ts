import { useCallback, useSyncExternalStore } from 'react'

/**
 * Keyed state that survives navigation but not a page reload.
 * Stands in for the backend until these modules have one.
 */
export function createMemoryStore<T>(initial: (key: string) => T) {
  const values = new Map<string, T>()
  const listeners = new Set<() => void>()

  const read = (key: string) => {
    if (!values.has(key)) values.set(key, initial(key))
    return values.get(key) as T
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  const set = (key: string, update: (current: T) => T) => {
    values.set(key, update(read(key)))
    listeners.forEach((listener) => listener())
  }

  function useStore(key: string) {
    const value = useSyncExternalStore(subscribe, () => read(key))
    const setValue = useCallback((update: (current: T) => T) => set(key, update), [key])

    return [value, setValue] as const
  }

  return { useStore, set, clear: () => values.clear() }
}
