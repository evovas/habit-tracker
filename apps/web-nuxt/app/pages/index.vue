<template>
  <div>
    Today
  </div>
</template>

<script setup lang="ts">
const getGreeting = (): string => {
  const hour = dayjs().hour();

  if (hour >= 5 && hour < 12) {
    return 'Good morning';
  } else if (hour >= 12 && hour < 17) {
    return 'Good afternoon';
  } else if (hour >= 17 && hour < 22) {
    return 'Good evening';
  }
  return 'Good night';
};
// const a = await useApiData('test', () => useNuxtApp().$api('/habits/несуществующий-id'));

definePageMeta({
  heading: () => getGreeting(),
});
</script>
