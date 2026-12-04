<template>
  <main class="story-picker story-scroll">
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
            :placeholder="`「${character.name}」`"
            :loading="index < 4 ? 'eager' : 'lazy'"
          />
          <div class="character-card__label">
            <strong>「{{ character.name }}」</strong>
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
  --story-scroll-track: #0a0a0f;
  --story-scroll-thumb: #60606c;
  color-scheme: dark;
  height: 100%;
  overflow-y: auto;
  padding: max(26px, env(safe-area-inset-top, 0px))
    max(18px, env(safe-area-inset-right, 0px))
    max(40px, env(safe-area-inset-bottom, 0px))
    max(18px, env(safe-area-inset-left, 0px));
  background: var(--story-scroll-track);

  h1 {
    margin: 0 0 22px;
    color: #e6d8b8;
    font-size: 24px;
    font-weight: 400;
    letter-spacing: 6px;
    text-align: center;
  }
}

.character-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.character-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  padding: 14px 10px 12px;
  color: inherit;
  background: rgb(30 30 40 / 55%);
  border: 1px solid color-mix(in srgb, var(--character-color) 33%, transparent);
  border-radius: 12px;
  text-decoration: none;

  &:focus-visible {
    outline-color: #e6d8b8;
  }
  &__image {
    display: grid;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    margin-bottom: 10px;
    border-radius: 10px;
    background: rgb(0 0 0 / 25%);
  }
  &__label {
    display: grid;
    text-align: center;

    strong {
      color: #f0ddb9;
      font-size: 19px;
      letter-spacing: 3px;
    }
    span {
      margin-top: 3px;
      color: #aaa;
      font-size: 12px;
      letter-spacing: 2px;
    }
  }
}

@media (hover: hover) {
  .character-card:hover {
    background: rgb(60 50 70 / 70%);
  }
}

@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .character-card {
    transition:
      background-color 0.3s,
      transform 0.3s;
  }
  .character-card:hover {
    transform: translateY(-4px);
  }
}
</style>
