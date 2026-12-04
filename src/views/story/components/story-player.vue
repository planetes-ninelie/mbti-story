<template>
  <main ref="stage" class="story-player" @click="advance">
    <StoryImage
      v-if="!intro || intro.id !== player.id"
      class="story-player__backdrop"
      :src="background"
      aria-hidden="true"
    />
    <div class="story-player__shade" aria-hidden="true"></div>

    <header class="story-toolbar">
      <button
        type="button"
        class="story-icon"
        title="返回"
        aria-label="返回"
        @click.stop="back"
      >
        <StoryToolIcon kind="back" />
      </button>
      <div class="story-toolbar__audio">
        <button
          type="button"
          class="story-icon"
          :title="voiceAvailable ? '配音' : '当前浏览器不支持配音'"
          aria-label="配音"
          :aria-pressed="voiceOn"
          :disabled="!voiceAvailable"
          @click.stop="toggleVoice"
        >
          <StoryToolIcon kind="voice" :muted="!voiceOn" />
        </button>
        <button
          type="button"
          class="story-icon"
          :title="musicAvailable ? '音乐' : '当前浏览器不支持音乐'"
          aria-label="音乐"
          :aria-pressed="musicOn"
          :disabled="!musicAvailable"
          @click.stop="audio.toggleMusic"
        >
          <StoryToolIcon kind="music" :muted="!musicOn" />
        </button>
      </div>
    </header>

    <StoryIntro
      v-if="intro"
      :character="intro"
      :self="intro.id === player.id"
      @continue="advance"
    />
    <template v-else>
      <div class="story-player__scene">
        <p
          v-if="session.node.chapter || session.node.caption"
          class="story-player__chapter"
        >
          {{ session.node.chapter || session.node.caption }}
        </p>
        <template v-if="npc && speaking">
          <StoryImage
            class="story-player__sprite"
            :src="portrait"
            :fallback="portraits[npc.id]"
            :data-mood="mood"
          />
        </template>
        <p
          v-if="!speaker && session.phase !== 'choices'"
          class="story-player__narration"
          aria-hidden="true"
        >
          {{ visibleLine }}
        </p>
      </div>

      <div class="story-player__reading story-scroll">
        <div
          v-if="session.phase === 'choices'"
          class="story-actions"
          role="group"
          aria-label="剧情选项"
        >
          <button
            v-for="(option, index) of options"
            :key="index"
            type="button"
            class="story-control"
            data-progression
            @click.stop="session.choose(index)"
          >
            {{ option.text }}
          </button>
        </div>
        <div
          v-else-if="session.phase === 'ending'"
          class="story-actions"
          role="group"
          aria-label="结局操作"
        >
          <button
            type="button"
            class="story-control"
            data-progression
            @click.stop="session.restart()"
          >
            再探本线（回到第一章）
          </button>
          <button
            type="button"
            class="story-control"
            @click.stop="emit('exit')"
          >
            重新选择角色
          </button>
        </div>
        <div
          v-if="speaker && speaking"
          class="story-dialog"
          :style="{ '--character-color': speaker.color }"
        >
          <StoryImage
            v-if="!npc"
            class="story-dialog__avatar"
            :src="selfAvatar"
            :fallback="avatars[player.id]"
            :placeholder="`「${player.name}」`"
            :data-mood="mood"
          />
          <div class="story-dialog__body">
            <div class="story-dialog__speaker">
              {{
                npc
                  ? `「${npc.name}」 · ${npc.title} · ${npc.mbti}`
                  : `你 · 「${player.name}」（${player.title}）`
              }}
            </div>
            <p aria-hidden="true">
              {{ visibleLine
              }}<span
                v-if="session.phase === 'line'"
                class="story-dialog__caret"
              />
            </p>
          </div>
        </div>
      </div>
      <span class="sr-only" aria-live="polite">{{ session.line }}</span>
      <button
        v-if="session.phase === 'typing' || session.phase === 'line'"
        type="button"
        class="story-advance"
        data-progression
        aria-label="继续"
        @click.stop="advance"
      >
        {{ session.phase === 'typing' ? '轻触显示全句' : '轻触继续' }}
      </button>
    </template>
  </main>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import StoryImage from './story-image.vue'
import StoryIntro from './story-intro.vue'
import StoryToolIcon from './story-tool-icon.vue'
import { characters } from '../data/characters.ts'
import { avatars, backgrounds, expressions, portraits } from '../data/media.ts'
import { useStory } from '../composables/use-story.ts'
import { useStoryAudio } from '../composables/use-story-audio.ts'
import type { Character, CharacterId, Choice, Mood, Story } from '../types.ts'

interface Props {
  player: Character
  story: Story
}
const props = defineProps<Props>()
const emit = defineEmits<{ exit: [] }>()
const stage = ref<HTMLElement | null>(null)
const { session, visibleLine } = useStory(props.story, props.player.id)
const audio = useStoryAudio()
const { musicAvailable, musicOn, voiceAvailable, voiceOn } = audio
const intro = computed<Character | undefined>(() =>
  characters.find((character) => character.id === session.intro),
)
const npc = computed<Character | undefined>(() => {
  const node = session.node
  return node.kind === 'dialogue' && node.speaker !== props.player.id
    ? characters.find((character) => character.id === node.speaker)
    : undefined
})
const speaker = computed<Character | undefined>(() =>
  session.node.kind === 'dialogue' ? (npc.value ?? props.player) : undefined,
)
const speaking = computed(
  () => session.phase === 'typing' || session.phase === 'line',
)
const mood = computed<Mood>(() =>
  session.node.kind === 'dialogue' ? (session.node.mood ?? 'calm') : 'calm',
)
const expressionImages: Partial<
  Record<CharacterId, Partial<Record<Mood, string>>>
> = expressions
const portrait = computed<string | undefined>(() =>
  npc.value
    ? (expressionImages[npc.value.id]?.[mood.value] ?? portraits[npc.value.id])
    : undefined,
)
const selfAvatar = computed(() => {
  const variant = expressionImages[props.player.id]?.[mood.value]
  return variant
    ? variant.replace('media/moods/', 'media/heads/')
    : avatars[props.player.id]
})
const background = computed<string | undefined>(() =>
  session.current.scene ? backgrounds[session.current.scene] : undefined,
)
const options = computed<readonly Choice[]>(() =>
  session.node.kind === 'ending' ? [] : (session.node.options ?? []),
)

function readLine() {
  audio.speak(session.line, speaker.value?.id ?? 'narrator', mood.value)
}
function advance() {
  audio.unlock()
  session.advance()
}
function back() {
  if (!session.back()) emit('exit')
}
function toggleVoice() {
  audio.toggleVoice()
  if (voiceOn.value && (session.phase === 'typing' || session.phase === 'line'))
    readLine()
}

watch(
  () =>
    [
      session.current.scene,
      session.node.kind === 'ending',
      session.node.musicCue,
    ] as const,
  ([scene, ending, cue]) => audio.setContext(scene, ending, cue),
  { immediate: true },
)
watch(
  () => session.phase === 'intro',
  (isIntro) => audio.setActive(!isIntro),
  { immediate: true },
)
watch(() => session.revision, readLine)
watch(
  () => session.phase,
  async (phase, previous) => {
    if (phase === 'choices' || phase === 'ending') audio.stopVoice()
    if ((phase === 'typing' && previous === 'line') || phase === 'line') return
    const hadFocus = stage.value?.contains(document.activeElement)
    await nextTick()
    if (hadFocus && document.activeElement === document.body)
      stage.value?.querySelector<HTMLElement>('[data-progression]')?.focus()
  },
)
</script>

<style scoped lang="scss" src="./story-player.scss"></style>
