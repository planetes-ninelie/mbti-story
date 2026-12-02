<template>
  <section class="intro" :style="{ '--character-color': character.color }">
    <div class="intro__portrait">
      <StoryImage
        class="intro__image"
        :src="portraits[character.id]"
        :fallback="avatars[character.id]"
        :placeholder="character.name"
      />
    </div>
    <div class="intro__details">
      <p class="intro__role">
        {{ self ? '你 · 扮演' : `登场 · ${decorateText(character.nation)}` }}
      </p>
      <h1>{{ character.name }}</h1>
      <p class="intro__identity">
        {{ character.title }} · {{ character.mbti }}
      </p>
      <p class="intro__description">{{ decorateText(character.intro) }}</p>
      <button
        type="button"
        class="story-control"
        data-progression
        @click="emit('continue')"
      >
        继续
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import StoryImage from './story-image.vue'
import { avatars, portraits } from '../data/media.ts'
import { decorateText } from '../text.ts'
import type { Character } from '../types.ts'

interface Props {
  character: Character
  self: boolean
}
defineProps<Props>()
const emit = defineEmits<{ continue: [] }>()
</script>

<style scoped lang="scss">
.intro {
  display: grid;
  align-content: center;
  gap: 14px;
  width: min(100%, 800px);
  margin: auto;
  padding-block: 14px 22px;
  text-align: center;

  &__portrait {
    min-width: 0;
  }
  &__image {
    width: min(100%, 420px);
    height: clamp(150px, 43dvh, 440px);
    object-fit: contain;
    margin-inline: auto;
  }
  &__details {
    min-width: 0;
    align-self: center;
  }
  &__role {
    color: #dabf91;
    margin: 0;
  }
  h1 {
    color: var(--character-color);
    font-size: 38px;
    margin: 4px 0;
  }
  &__identity {
    color: #ded2b7;
    margin: 0;
  }
  &__description {
    margin: 12px auto 18px;
    max-width: 36ch;
    line-height: 1.75;
  }
}
@media (min-width: 650px) and (min-aspect-ratio: 4/3) {
  .intro {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .intro__image {
    height: clamp(160px, 64dvh, 520px);
  }
}
</style>
