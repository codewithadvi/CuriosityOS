import { useSyncExternalStore } from 'react'
import { subscribe, getState } from './store'

// Subscribe a component to the whole persisted state. Selectors keep
// re-renders cheap; the store snapshot is a fresh object each write so
// referential-equality on the selected slice is what matters.
export function useStore(selector = (s) => s) {
  return useSyncExternalStore(
    subscribe,
    () => selector(getState()),
    () => selector(getState()),
  )
}
