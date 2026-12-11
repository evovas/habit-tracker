<template>
  <div class="header">
    <UiButton
      text="Show menu"
      variant="secondary"
      icon="menu"
      icon-only
      class="menu-button"
      @click="$emit('showMenu')"
    />
    <h1 class="title">{{ heading ?? 'Daymark' }}</h1>
  </div>
</template>

<script setup lang="ts">
defineEmits<{
  showMenu: [];
}>();
const heading = computed(() => {
  const metaHeading = useRoute().meta.heading;
  if (typeof metaHeading === 'function') {
    return metaHeading();
  }
  return metaHeading;
});
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/typography" as typo;
@use "@habit-tracker/styles/breakpoints" as bp;

.header {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 16px 20px;

  @include bp.tablet {
    padding: 22px 32px;
  }
}

.menu-button {
  @include bp.tablet {
    display: none;
  }
}

.title {
  @include typo.heading-l-regular;

  margin: 0;
}
</style>
