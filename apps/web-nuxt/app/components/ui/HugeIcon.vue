<template>
  <HugeiconsIcon
    :size="size"
    :color="color"
    :stroke-width="strokeWidth"
    :icon="icon"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import type { IconSvgObject } from '@hugeicons/core-free-icons/types';
import { HugeiconsIcon } from '@hugeicons/vue';

const {
  size = 19,
  color = 'currentColor',
  strokeWidth = 2,
} = defineProps<{
  size?: number;
  color?: string;
  strokeWidth?: number;
  icon: IconSvgObject;
}>();
</script>

<style scoped>

</style>
