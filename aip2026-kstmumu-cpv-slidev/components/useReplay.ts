import { ref, watch, nextTick } from 'vue'
import { useIsSlideActive } from '@slidev/client'

// true while the slide is shown; flips false then true on every entry so CSS animations replay
export function useReplay() {
  const active = useIsSlideActive()
  const go = ref(false)
  watch(active, async (a) => {
    go.value = false
    if (a) { await nextTick(); requestAnimationFrame(() => { go.value = true }) }
  }, { immediate: true })
  return go
}
