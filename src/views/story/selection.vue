<template>
  <main class="story-picker">
    <h1>「安谧」与「提艾」</h1>
    <ul class="character-grid">
      <li v-for="(character, index) of characters" :key="character.id">
        <RouterLink
          class="character-card"
          :style="{ '--character-color': character.color }"
          :to="{ name: 'story-play', params: { characterId: character.id } }"
        >
          <StoryImage
            class="character-card__image"
            :src="avatars[character.id]"
            :placeholder="character.name"
            :loading="index < 4 ? 'eager' : 'lazy'"
          />
          <div class="character-card__label">
            <strong>{{ character.name }}</strong>
            <span>{{ character.mbti }}</span>
          </div>
        </RouterLink>
      </li>
    </ul>
  </main>
</template>

<script setup lang="ts">
import { characters } from './data/characters.ts'
import { avatars } from './data/media.ts'
import StoryImage from './components/story-image.vue'
</script>

<style scoped lang="scss">
.story-picker {
  min-height: 100dvh;
  padding: max(28px, env(safe-area-inset-top, 0px))
    max(16px, env(safe-area-inset-right, 0px))
    max(32px, env(safe-area-inset-bottom, 0px))
    max(16px, env(safe-area-inset-left, 0px));
  background: #101116;
  color: #f1e8d4;
  font-family: KaiTi, STKaiti, 'Noto Serif SC', serif;

  h1 {
    margin: 0 0 24px;
    font-size: 28px;
    text-align: center;
  }
}

.character-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  max-width: 920px;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.character-card {
  display: block;
  overflow: hidden;
  color: inherit;
  background: #1d1e25;
  border: 1px solid color-mix(in srgb, var(--character-color) 58%, #29262a);
  border-radius: 8px;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    border-color: var(--character-color);
    outline-color: #f1e8d4;
  }
  &__image {
    display: grid;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
  }
  &__label {
    padding: 10px 8px 12px;
    text-align: center;
  }
  strong,
  span {
    display: block;
  }
  strong {
    font-size: 21px;
  }
  span {
    margin-top: 3px;
    font:
      12px system-ui,
      sans-serif;
    color: #d3cfca;
  }
}

@media (min-width: 680px) {
  .character-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
  }
  .story-picker h1 {
    font-size: 36px;
    margin-bottom: 30px;
  }
}
</style>
