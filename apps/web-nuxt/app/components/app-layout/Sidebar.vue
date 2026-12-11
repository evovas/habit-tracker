<template>
  <div class="sidebar">
    <picture class="logo">
      <source
        srcSet="~/assets/logo-tablet.svg"
        media="(768px <= width <= 1280px)"
        width="36"
        height="36"
      />
      <img
        src="~/assets/logo.svg"
        alt="Daymark"
        width="128"
        height="34"
      />
    </picture>
    <nav class="navigation">
      <ul class="navigation-list">
        <li v-for="item in menuItems" :key="item.text">
          <NuxtLink
            :to="item.route"
            class="navigation-item"
            @click="$emit('closeMenu')"
          >
            <UiHugeIcon :icon="item.icon" />
            <span class="navigation-text">{{ item.text }}</span>
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup lang="ts">
import type { IconSvgObject } from '@hugeicons/core-free-icons/types';

import type { RouteLocationRaw } from '#vue-router';

interface MenuItem {
  text: string;
  route: RouteLocationRaw;
  icon: IconSvgObject;
}

defineEmits<{
  closeMenu: [];
}>();

const menuItems: MenuItem[] = [
  {
    text: 'Today',
    route: '/',
    icon: sidebarIcons.today,
  },
  {
    text: 'Week',
    route: '/week',
    icon: sidebarIcons.week,
  },
  {
    text: 'Habits',
    route: '/habits',
    icon: sidebarIcons.habits,
  },
  {
    text: 'Settings',
    route: '/settings',
    icon: sidebarIcons.settings,
  },
];
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/breakpoints" as bp;
@use "@habit-tracker/styles/visually-hidden" as hidden;
@use "@habit-tracker/styles/typography" as typo;

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 32px;

  height: 100%;
  padding: 28px 20px;

  background-color: var(--card-background-color);
}

.logo {
  width: 128px;
  height: 34px;

  @include bp.only-tablet {
    width: 36px;
    height: 36px;
    margin: 0 auto;
  }
}

.navigation {
  min-width: 192px;

  @include bp.only-tablet {
    min-width: auto;
  }
}

.navigation-list {
  display: flex;
  flex-direction: column;
  gap: 8px;

  margin: 0;
  padding: 0;

  list-style: none;
}

.navigation-item {
  display: flex;
  gap: 12px;
  align-items: center;

  padding: 12px;
  border-radius: 12px;

  color: var(--content-accent-color);

  &:hover,
  &:focus-visible,
  &[aria-current="page"] {
    color: var(--primary-color);
  }

  &[aria-current="page"] {
    background-color: var(--primary-accent-color);
  }
}

.navigation-text {
  display: inline;

  @include typo.body-m-medium;

  @include bp.only-tablet {
    @include hidden.visually-hidden;
  }
}
</style>
