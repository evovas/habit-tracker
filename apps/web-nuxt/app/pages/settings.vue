<template>
  <div class="page">
    <UiButton
      variant="warning"
      text="Log out"
      :disabled="isPending"
      class="logout-button"
      @click="handleLogout"
    />
  </div>
</template>

<script setup lang="ts">
const { logout } = useAuth();
const isPending = ref(false);
const handleLogout = async () => {
  try {
    isPending.value = true;
    await logout();
  } catch {
    isPending.value = false;
  }
};
</script>

<style scoped lang="scss">
.page {
  width: 100%;
}

.logout-button {
  width: 100%;
}
</style>
