<template>
  <img
    v-if="source"
    :key="source"
    v-bind="$attrs"
    :src="source"
    referrerpolicy="no-referrer"
    decoding="async"
    :alt="alt"
    @error="onError"
  />
  <span
    v-else-if="placeholder"
    v-bind="$attrs"
    class="image-placeholder"
    aria-hidden="true"
    >{{ placeholder }}</span
  >
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

defineOptions({ inheritAttrs: false })
interface Props {
  src?: string
  fallback?: string
  alt?: string
  placeholder?: string
}
const props = withDefaults(defineProps<Props>(), { alt: '' })
const failed = ref<Set<string>>(new Set())
const source = computed<string | undefined>(() =>
  [props.src, props.fallback].find((url) => url && !failed.value.has(url)),
)
watch(
  () => [props.src, props.fallback],
  () => {
    failed.value = new Set()
  },
)

function onError(event: Event) {
  if (event.target instanceof HTMLImageElement)
    failed.value.add(event.target.getAttribute('src') ?? '')
}
</script>

<style scoped lang="scss">
.image-placeholder {
  display: grid;
  place-items: center;
  background: #252229;
  color: #e8dfca;
  font-size: 28px;
}
</style>
