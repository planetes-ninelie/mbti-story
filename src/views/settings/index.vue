<template>
  <h1>{{ t('settings') }}</h1>
  <fieldset class="language-picker">
    <legend>{{ t('language') }}</legend>
    <RadioGroup v-model="locale">
      <Radio name="zh-CN"><span lang="zh-CN">简体中文</span></Radio>
      <Radio name="en"><span lang="en">English</span></Radio>
    </RadioGroup>
  </fieldset>
</template>

<script setup lang="ts">
import { Radio, RadioGroup } from 'vant'
import { useI18n } from 'vue-i18n'
import 'vant/es/radio/style'
import 'vant/es/radio-group/style'

const { t, locale } = useI18n({ useScope: 'global' })
</script>

<style scoped lang="scss">
.language-picker {
  padding: 0;
  border: 0;
  margin: 0;
  min-inline-size: 0;

  :deep(.van-radio) {
    min-height: 44px;
    padding-inline: 4px;
  }
}
</style>
