<template>
  <StoryPlayer v-if="story" :story="story" :player="player" @exit="exit" />
  <main v-else class="load-state">
    <template v-if="failed">
      <h1>剧情加载失败</h1>
      <button class="story-control" type="button" @click="load">重试</button>
      <RouterLink :to="{ name: 'home' }" replace>返回选角</RouterLink>
    </template>
    <p v-else role="status">正在加载剧情…</p>
  </main>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import StoryPlayer from './components/story-player.vue'
import { stories } from './data/routes/index.ts'
import type { Character, Story } from './types.ts'

interface Props {
  player: Character
}
const props = defineProps<Props>()
const router = useRouter()
const story = shallowRef<Story | null>(null)
const failed = ref<boolean>(false)
let disposed = false

async function load() {
  failed.value = false
  try {
    const content = await stories[props.player.id]()
    if (!disposed) story.value = content
  } catch (error) {
    if (!disposed) {
      failed.value = true
      console.warn('剧情加载失败', error)
    }
  }
}

function exit() {
  void router.replace({ name: 'home' })
}
void load()
onBeforeUnmount(() => {
  disposed = true
})
</script>

<style scoped lang="scss">
.load-state {
  min-height: 100dvh;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 14px;
  padding: 16px;
  background: #101116;
  color: #f1e8d4;
  a {
    color: inherit;
  }
}
</style>
