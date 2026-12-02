<template>
  <main ref="stage" class="story-player" @click.self="advance">
    <StoryImage
      class="story-player__backdrop"
      :src="background"
      aria-hidden="true"
    />
    <div class="story-player__shade" aria-hidden="true"></div>

    <header class="story-toolbar">
      <button
        type="button"
        class="story-control story-icon"
        title="返回"
        aria-label="返回"
        @click="back"
      >
        <Icon name="arrow-left" />
      </button>
      <p v-if="!intro && session.node.chapter" class="story-toolbar__chapter">
        {{ session.node.chapter }}
      </p>
      <div class="story-toolbar__audio">
        <button
          type="button"
          class="story-control story-icon"
          :title="musicAvailable ? '音乐' : '当前浏览器不支持音乐'"
          aria-label="音乐"
          :aria-pressed="musicOn"
          :disabled="!musicAvailable"
          @click="audio.toggleMusic"
        >
          <Icon name="music-o" />
        </button>
        <button
          type="button"
          class="story-control story-icon"
          :title="voiceAvailable ? '配音' : '当前浏览器不支持配音'"
          aria-label="配音"
          :aria-pressed="voiceOn"
          :disabled="!voiceAvailable"
          @click="toggleVoice"
        >
          <Icon :name="voiceOn ? 'volume-o' : 'close'" />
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
      <div class="story-player__scene" @click="advance">
        <template v-if="npc">
          <StoryImage
            class="story-player__sprite"
            :src="portrait"
            :fallback="portraits[npc.id]"
            :data-mood="mood"
          />
          <span class="story-player__name" :style="{ color: npc.color }"
            >{{ npc.name }} · {{ npc.mbti }}</span
          >
        </template>
        <div v-if="!speaker" class="story-player__narration" aria-hidden="true">
          {{ visibleLine }}
        </div>
      </div>

      <div class="story-player__reading">
        <div
          v-if="speaker"
          class="story-dialog"
          :style="{ '--character-color': speaker.color }"
          @click="advance"
        >
          <StoryImage
            v-if="!npc"
            class="story-dialog__avatar"
            :src="avatars[player.id]"
            :placeholder="player.name"
            :data-mood="mood"
          />
          <div class="story-dialog__body">
            <div class="story-dialog__speaker">
              {{
                npc
                  ? `${npc.name} · ${npc.title}`
                  : `你 · ${player.name}（${player.title}）`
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
        <span class="sr-only" aria-live="polite">{{ session.line }}</span>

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
            @click="session.choose(index)"
          >
            {{ decorateText(option.text) }}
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
            @click="session.restart()"
          >
            再探本线（回到第一章）
          </button>
          <button type="button" class="story-control" @click="emit('exit')">
            重新选择角色
          </button>
        </div>
        <div v-else class="story-advance">
          <button
            key="advance"
            type="button"
            class="story-control story-icon"
            data-progression
            title="继续"
            aria-label="继续"
            @click="advance"
          >
            <Icon name="arrow-down" />
          </button>
        </div>
      </div>
    </template>
  </main>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { Icon } from 'vant'
import 'vant/es/icon/style'
import StoryImage from './story-image.vue'
import StoryIntro from './story-intro.vue'
import { characters } from '../data/characters.ts'
import { avatars, backgrounds, expressions, portraits } from '../data/media.ts'
import { narratorProfile, voiceProfiles } from '../data/sound.ts'
import { useStory } from '../composables/use-story.ts'
import { useStoryAudio } from '../composables/use-story-audio.ts'
import { decorateText } from '../text.ts'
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
  return node.kind === 'dialogue'
    ? characters.find((character) => character.id === node.speaker)
    : undefined
})
const speaker = computed<Character | undefined>(() =>
  session.node.kind === 'dialogue' ? (npc.value ?? props.player) : undefined,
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
const background = computed<string | undefined>(() =>
  session.current.scene ? backgrounds[session.current.scene] : undefined,
)
const options = computed<readonly Choice[]>(() =>
  session.node.kind === 'ending' ? [] : (session.node.options ?? []),
)

function readLine() {
  audio.speak(
    session.line,
    speaker.value ? voiceProfiles[speaker.value.id] : narratorProfile,
  )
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

watch(() => session.current.scene, audio.setScene, { immediate: true })
watch(
  () => session.phase === 'intro',
  (isIntro) => audio.setActive(!isIntro),
  { immediate: true },
)
watch(() => session.revision, readLine)
watch(
  () => session.phase,
  async (phase, previous) => {
    if ((phase === 'typing' && previous === 'line') || phase === 'line') return
    const hadFocus = stage.value?.contains(document.activeElement)
    await nextTick()
    if (hadFocus && document.activeElement === document.body)
      stage.value?.querySelector<HTMLElement>('[data-progression]')?.focus()
  },
)
</script>

<style scoped lang="scss" src="./story-player.scss"></style>
