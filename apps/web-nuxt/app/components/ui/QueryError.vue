<template>
  <div
    role="alert"
    class="error-wrapper"
    :class="variant"
  >
    <UiHugeIcon :icon="appIcons.alert" />
    <span class="error-text">
      {{ getUserErrorMessage(vocabulary, error) }}
    </span>
    <button
      type="button"
      class="error-retry-button"
      @click="$emit('retry')"
    >
      <UiHugeIcon
        v-if="!withoutRetryIcon"
        :icon="appIcons.retry"
        :size="12"
      />
      {{ actionRetryButton }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { KnownAppError } from '@habit-tracker/core/api';
import { getUserErrorMessage } from '@habit-tracker/core/api';

const {
  variant = 'row',
  actionRetryButton = 'Retry',
  vocabulary = {},
} = defineProps<{
  error: KnownAppError;
  variant?: 'row' | 'column';
  vocabulary?: Partial<Record<string, string>>;
  actionRetryButton?: string;
  withoutRetryIcon?: boolean;
}>();

defineEmits<{
  retry: [];
}>();
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/typography" as typo;
@use "@habit-tracker/styles/breakpoints" as bp;

.error-wrapper {
  display: flex;
  gap: 6px;
  align-items: center;
  justify-content: center;

  color: var(--warning-color);

  &.row {
    flex-direction: row;
    text-align: left;
  }

  &.column {
    flex-direction: column;
    text-align: center;
  }
}

.error-text {
  white-space: pre-wrap;

  @include typo.body-xs-regular;

  @include bp.tablet {
    @include typo.body-s-regular;
  }
}

.error-retry-button {
  display: flex;
  gap: 6px;
  align-items: center;

  padding: 4px 8px;
  border: none;
  border-radius: 8px;

  background-color: var(--warning-background-color);

  @include typo.body-xs-regular;
}
</style>
