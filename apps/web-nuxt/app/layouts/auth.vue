<template>
  <div class="auth-page">
    <main class="auth-main">
      <img
        src="../assets/logo.svg"
        class="auth-logo"
        alt="Daymark logo"
        width="128"
        height="34"
      />
      <div class="auth-wrapper">
        <slot />
      </div>
      <span class="copyright">© {{ year }} Daymark</span>
    </main>
    <aside class="auth-aside">
      <div class="aside-text-wrapper">
        <p class="aside-quote">Consistency isn’t perfection.<br />It’s returning to what matters.</p>
        <span class="aside-author">The Daymark method</span>
      </div>
      <img
        src="../assets/auth-illustration.svg"
        class="auth-illustration"
        alt="Screen with day's habits"
        width="520"
        height="408"
      />
    </aside>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue';

defineSlots<{
  default: () => Component;
}>();

const year = dayjs().year();
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/typography" as typo;
@use "@habit-tracker/styles/breakpoints" as bp;

.auth-page {
  display: grid;
  grid-template-columns: 1fr;
  height: 100%;

  @include bp.desktop {
    grid-template-columns: 1fr 780px;
  }
}

.auth-main {
  display: flex;
  flex-direction: column;
  padding: 28px 20px;
  background-color: var(--card-background-color);

  @include bp.desktop {
    padding: 40px 90px;
  }
}

.auth-wrapper {
  width: min(100%, 480px);
  margin: auto;
}

.copyright {
  color: var(--content-soft-color);

  @include typo.caption-regular;
}

.auth-aside {
  --auth-gradient-start: #eeeeff;
  --auth-gradient-end: #dff8ef;

  display: none;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;

  padding: 64px;

  background: linear-gradient(180deg, var(--auth-gradient-start) 0%, var(--auth-gradient-end) 100%);

  @media (prefers-color-scheme: dark) {
    --auth-gradient-start: #242641;
    --auth-gradient-end: #1d3234;
  }

  @include bp.desktop {
    display: flex;
  }
}

.aside-text-wrapper {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.aside-quote {
  margin: 0;

  @include typo.heading-xl-regular;
}

.aside-author {
  color: var(--content-accent-color);

  @include typo.body-s-regular;
}

.auth-illustration {
  transform: rotate(-2deg);
  border-radius: 24px;
  box-shadow: 0 18px 48px rgb(50 50 106 / 0.1216);
}
</style>
