<!-- eslint-disable vuejs-accessibility/no-static-element-interactions -->
<template>
  <div class="app" @keydown.esc="isMenuOpen = false">
    <!-- eslint-enable vuejs-accessibility/no-static-element-interactions -->
    <header class="app-header">
      <AppLayoutHeader @show-menu="isMenuOpen = true" />
    </header>
    <div
      class="app-sidebar-backdrop"
      :class="{ 'app-sidebar-open': isMenuOpen }"
    >
      <div
        ref="sidebar"
        class="app-sidebar"
        :class="{ 'app-sidebar-open': isMenuOpen }"
      >
        <AppLayoutSidebar @close-menu="isMenuOpen = false" />
      </div>
    </div>
    <main class="app-main">
      <NuxtErrorBoundary ref="errorBoundary" retry-on-client>
        <template #error="{ error }">
          <div class="error-boundary">
            <div role="alert" class="error-wrapper">
              <p class="error-status">{{ error.status }}</p>
              <p class="error-message">{{ getUserErrorMessage({}, ensureAppError(getErrorData(error))) }}</p>
              <UiButton
                :text="isIndexPage ? 'Try again' : 'Return to Main page'"
                variant="secondary"
                class="error-clear-button"
                @click="clearError"
              />
            </div>
          </div>
        </template>
        <slot />
      </NuxtErrorBoundary>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ensureAppError, getUserErrorMessage } from '@habit-tracker/core/api';

import type { NuxtErrorBoundary } from '#components';
import { getErrorData } from '~/utils/error-data.ts';

defineSlots<{
  default: () => Component;
}>();

const router = useRouter();

const isMenuOpen = ref(false);

const sidebar = useTemplateRef('sidebar');
onClickOutside(sidebar, () => {
  isMenuOpen.value = false;
});

const errorBoundary = useTemplateRef<InstanceType<typeof NuxtErrorBoundary>>('errorBoundary');
const isIndexPage = computed(() => router.currentRoute.value.fullPath === '/');
const clearError = () => {
  if (isIndexPage.value) {
    errorBoundary.value?.clearBoundaryError();
  } else {
    void router.push('/');
  }
};

watch(
  () => router.currentRoute.value.fullPath,
  () => {
    errorBoundary.value?.clearBoundaryError();
  },
);
</script>

<style scoped lang="scss">
@use "sass:math";
@use "@habit-tracker/styles/breakpoints" as bp;
@use "@habit-tracker/styles/typography" as typo;

.app {
  display: grid;
  grid-template-areas:
    "header"
    "main";
  grid-template-columns: 1fr;
  grid-template-rows: max-content 1fr;

  height: 100%;

  @include bp.tablet {
    grid-template-areas:
      "sidebar header"
      "sidebar main";
    grid-template-columns: max-content 1fr;
  }
}

.app-header {
  grid-area: header;
}

.app-sidebar-backdrop {
  grid-area: sidebar;
  height: 100%;

  &.app-sidebar-open {
    visibility: visible;
    background-color: rgb(0 0 0 / 0.5);
    transition:
      background-color 0.2s ease-in-out,
      visibility 0s;
  }

  @include bp.only-mobile {
    position: fixed;
    z-index: 1000;
    inset: 0;

    visibility: hidden;
    background-color: rgb(0 0 0 / 0);

    transition:
      background-color 0.2s ease-in-out,
      visibility 0s linear 0.2s;
  }
}

.app-sidebar {
  height: 100%;

  @include bp.only-mobile {
    position: fixed;
    top: 0;
    bottom: 0;
    transform: translateX(-100%);

    visibility: hidden;

    transition:
      transform 0.2s ease-in-out,
      visibility 0s linear 0.2s;

    &.app-sidebar-open {
      transform: translateX(0);
      visibility: visible;
      transition:
        transform 0.2s ease-in-out,
        visibility 0s;
    }
  }
}

.app-main {
  grid-area: main;
  width: 100%;
  height: 100%;
  padding: 12px 20px;

  @include bp.tablet {
    padding: 18px 32px;
  }
}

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
