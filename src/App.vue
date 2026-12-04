<template>
  <div v-if="route.meta.story" class="story-shell">
    <RouterView :key="route.path" />
  </div>
  <div v-else class="shell">
    <header class="shell__header">
      <div class="shell__bar">
        <RouterLink class="shell__brand" :to="{ name: 'home' }"
          >MBTI Story</RouterLink
        >
        <nav class="shell__nav">
          <RouterLink :to="{ name: 'home' }">{{ t('home') }}</RouterLink>
          <RouterLink :to="{ name: 'settings' }">{{
            t('settings')
          }}</RouterLink>
        </nav>
      </div>
    </header>
    <main class="shell__main">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t, locale } = useI18n({ useScope: 'global' })
const route = useRoute()
watchEffect(() => {
  document.documentElement.lang = route.meta.story ? 'zh-CN' : locale.value
  document.title = route.meta.story
    ? '「安谧」与「提艾」 · MBTI 古风角色扮演'
    : 'MBTI Story'
})
</script>

<style scoped lang="scss">
.story-shell {
  display: grid;
  place-content: center;
  grid-template-columns: min(100vw, 56.25dvh, 520px);
  grid-template-rows: min(177.77778vw, 100dvh, 924.44444px);
  min-height: 100vh;
  min-height: 100dvh;
  background: #0a0a0e;
  color: #f2ecdc;
  font-family: KaiTi, STKaiti, 'Noto Serif SC', serif;
}

.shell {
  min-height: 100vh;
  min-height: 100dvh;
  padding-bottom: env(safe-area-inset-bottom, 0px);

  &__header {
    border-bottom: 1px solid #dae5e0;
    background: #fff;
    padding-top: env(safe-area-inset-top, 0px);
  }

  &__bar,
  &__main {
    width: min(100%, 960px);
    margin-inline: auto;
    padding-inline: 16px;
    padding-left: max(16px, env(safe-area-inset-left, 0px));
    padding-right: max(16px, env(safe-area-inset-right, 0px));
  }

  &__bar {
    min-height: 64px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
  }

  &__brand,
  &__nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: inherit;
    text-decoration: none;
  }

  &__brand {
    font-weight: 700;
  }

  &__nav a {
    padding-inline: 10px;
  }

  &__nav .router-link-exact-active {
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  &__main {
    padding-block: 24px;
  }
}
</style>
