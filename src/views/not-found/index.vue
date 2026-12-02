<template>
  <h1>{{ t('notFound') }}</h1>
  <RouterLink :to="{ name: 'home' }">{{ t('home') }}</RouterLink>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })
</script>
