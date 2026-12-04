<template>
  <svg
    width="44"
    height="44"
    viewBox="0 0 48 48"
    fill="none"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <!-- 海棠窗的四瓣轮廓，三枚按钮共用同一副边框。 -->
    <path
      d="M24 2.5c5.3 0 8.7 3.1 10.1 7.7 6.9 1.1 11.4 6 11.4 13.8s-4.5 12.7-11.4 13.8c-1.4 4.6-4.8 7.7-10.1 7.7s-8.7-3.1-10.1-7.7C7 36.7 2.5 31.8 2.5 24S7 11.3 13.9 10.2C15.3 5.6 18.7 2.5 24 2.5Z"
      fill="var(--seal-fill)"
      stroke="var(--seal-rim)"
    />
    <path
      d="M18 8.2q6-6 12 0M18 39.8q6 6 12 0"
      stroke="var(--seal-rim)"
      stroke-width=".8"
    />
    <g stroke="currentColor" stroke-width="1.9">
      <g v-if="kind === 'back'">
        <path d="M22 16.5 13 24l9 7.5" />
        <path d="M14 24h13c4.6 0 7.2-2.1 7.2-5.2 0-1.9-1.4-3.2-3-3" />
      </g>
      <g v-else-if="kind === 'voice'">
        <path
          d="M35 22.8c0 5-4.8 8.8-11 8.8-1.1 0-2.3-.1-3.4-.4l-6 3 1.3-5.4a7.9 7.9 0 0 1-3-6c0-5 4.9-8.9 11.1-8.9s11 3.9 11 8.9Z"
        />
        <path d="M18.5 22v2m3.6-5.3v8m3.6-6.5v5m3.6-4v2" stroke-width="1.6" />
      </g>
      <g v-else transform="rotate(32 24 24)" stroke-width="1.7">
        <path
          d="M22.4 11.5h3.2l-.3 9.4c0 3.9 5.4 5.3 5.4 10.3 0 3.2-2.9 5.3-6.7 5.3s-6.7-2.1-6.7-5.3c0-5 5.4-6.4 5.4-10.3Z"
        />
        <path
          d="m22.4 11.5-.8-2.8 4.3.5-.3 2.3M20 15h2m3.6 2.3h2.1M24 16v14.5m-2.7 1.3h5.4"
          stroke-width="1.3"
        />
      </g>
    </g>
    <g v-if="muted">
      <path d="m13.5 13.5 21 21" stroke="var(--seal-fill)" stroke-width="5" />
      <path d="m13.5 13.5 21 21" stroke="currentColor" stroke-width="1.8" />
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ kind: 'back' | 'voice' | 'music'; muted?: boolean }>()
</script>
