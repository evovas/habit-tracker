<template>
  <NuxtLayout :name="layout">
    <div class="error-boundary">
      <div role="alert" class="error-wrapper">
        <p class="error-status">{{ error.status }}</p>
        <p class="error-message">{{ getUserErrorMessage({}, ensureAppError(getErrorData(error))) }}</p>
        <UiButton
          text="Reload app"
          variant="secondary"
          class="error-clear-button"
          @click="resetApp"
        />
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { ensureAppError, getUserErrorMessage } from '@habit-tracker/core/api';

import type { NuxtError } from '#app';
import { getErrorData } from '~/utils/error-data.ts';

defineProps<{ error: NuxtError }>();

const { user } = useAuth();
const layout = computed(() => (user.value ? 'default' : 'auth'));

const resetApp = () => {
  window.location.assign('/');
};
</script>

<style scoped lang="scss">
@use "sass:math";
@use "@habit-tracker/styles/typography" as typo;

.error-boundary {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  height: 100%;
}

.error-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.error-status {
  margin: 0;
  font-size: math.div(96px, 16px) * 1rem;
  color: var(--warning-color);
}

.error-message {
  margin: 0;
  white-space: pre-wrap;

  @include typo.heading-s-regular;
}

.error-clear-button {
  margin-top: 24px;
}
</style>
