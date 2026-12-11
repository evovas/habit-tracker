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
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue';

defineSlots<{
  default: () => Component;
}>();

const isMenuOpen = ref(false);

const sidebar = useTemplateRef('sidebar');
onClickOutside(sidebar, () => {
  isMenuOpen.value = false;
});
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/breakpoints" as bp;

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
</style>
