<template>
  <div class="app">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue';

defineSlots<{
  default: () => Component;
}>();
</script>

<style scoped lang="scss">
.app {
  display: flex;
  flex-direction: column;
  height: 100%;
}
</style>
