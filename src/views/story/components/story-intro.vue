<template>
  <section
    class="intro story-scroll"
    :style="{ '--character-color': character.color }"
  >
    <p class="intro__role">
      {{ `${self ? '主控' : '登场'} · 「${character.nation}」` }}
    </p>
    <StoryImage
      class="intro__image"
      :src="portraits[character.id]"
      :fallback="avatars[character.id]"
      :placeholder="`「${character.name}」`"
    />
    <h1>「{{ character.name }}」</h1>
    <p class="intro__mbti">{{ character.mbti }}</p>
    <p class="intro__title">{{ character.title }}</p>
    <p class="intro__description">{{ character.intro }}</p>
    <button
      type="button"
      class="intro__hint"
      aria-label="继续"
      data-progression
      @click.stop="emit('continue')"
    >
      轻触继续
    </button>
  </section>
</template>

<script setup lang="ts">
import StoryImage from './story-image.vue'
import { avatars, portraits } from '../data/media.ts'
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
  position: relative;
  display: flex;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  flex-direction: column;
  align-items: center;
  justify-content: safe center;
  padding: calc(62px + env(safe-area-inset-top, 0px))
    max(26px, env(safe-area-inset-right, 0px))
    calc(62px + env(safe-area-inset-bottom, 0px))
    max(26px, env(safe-area-inset-left, 0px));
  background: radial-gradient(
    ellipse at 50% 35%,
    rgb(20 20 30 / 92%),
    rgb(6 6 10 / 97%)
  );
  text-align: center;

  > * {
    flex-shrink: 0;
  }
  &__role {
    margin: 0 0 18px;
    color: #c9b98f;
    font-size: 13px;
    letter-spacing: 6px;
  }
  &__image {
    width: 58%;
    max-height: calc(46dvh - 28px);
    margin-bottom: 16px;
    object-fit: contain;
    filter: drop-shadow(0 10px 24px rgb(0 0 0 / 60%));
  }
  h1 {
    margin: 0 0 6px;
    color: var(--character-color);
    font-size: 30px;
    font-weight: 400;
    letter-spacing: 6px;
  }
  &__mbti {
    margin: 0 0 4px;
    color: #ccc;
    font-size: 14px;
    letter-spacing: 3px;
  }
  &__title {
    margin: 0 0 16px;
    color: #bbb;
    font-size: 14px;
    letter-spacing: 2px;
  }
  &__description {
    max-width: 84%;
    margin: 0;
    color: #ddd;
    font-size: 15px;
    line-height: 1.9;
  }
  &__hint {
    position: absolute;
    bottom: calc(18px + env(safe-area-inset-bottom, 0px));
    min-height: 44px;
    padding-inline: 10px;
    border: 0;
    background: transparent;
    color: #999;
    font: inherit;
    font-size: 12px;
    letter-spacing: 2px;
    cursor: pointer;

    &:focus-visible {
      outline-color: #e6d8b8;
    }
  }
}

@media (max-height: 500px) {
  .intro {
    padding-block: calc(54px + env(safe-area-inset-top, 0px))
      calc(44px + env(safe-area-inset-bottom, 0px));
  }
  .intro__image {
    max-height: 24dvh;
  }
  .intro__role,
  .intro__image,
  .intro__title {
    margin-bottom: 8px;
  }
  .intro__description {
    max-width: 100%;
    line-height: 1.65;
  }
  .intro__hint {
    position: static;
    margin-top: 8px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .intro__hint:not(:focus) {
    animation: hint-blink 1.6s infinite;
  }
  @keyframes hint-blink {
    50% {
      opacity: 0.4;
    }
  }
}
</style>
