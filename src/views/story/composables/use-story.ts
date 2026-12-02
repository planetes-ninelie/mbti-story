import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { createSession } from '../session.ts'
import type { CharacterId, Story } from '../types.ts'

export function useStory(story: Story, player: CharacterId) {
  const session = reactive(createSession(story, player))
  const position = ref<number>(0)
  const letters = computed<string[]>(() => Array.from(session.line))
  const visibleLine = computed<string>(() =>
    session.phase === 'typing'
      ? letters.value.slice(0, position.value).join('')
      : session.line,
  )
  let timer: number | undefined
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

  function stop() {
    window.clearTimeout(timer)
  }
  function schedule() {
    stop()
    if (session.phase !== 'typing' || document.hidden) return
    if (motion.matches || position.value >= letters.value.length) {
      session.completeLine()
      return
    }
    timer = window.setTimeout(() => {
      position.value += 1
      schedule()
    }, 55)
  }

  watch(
    () => session.revision,
    () => {
      position.value = 0
      schedule()
    },
  )
  watch(
    () => session.phase,
    () => {
      if (session.phase !== 'typing') stop()
    },
  )
  onMounted(() => {
    document.addEventListener('visibilitychange', schedule)
    motion.addEventListener('change', schedule)
  })
  onBeforeUnmount(() => {
    stop()
    document.removeEventListener('visibilitychange', schedule)
    motion.removeEventListener('change', schedule)
  })
  return { session, visibleLine }
}
