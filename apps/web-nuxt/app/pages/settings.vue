<template>
  <div class="page">
    <UiButton
      variant="warning"
      text="Log out"
      :disabled="isPending"
      class="logout-button"
      @click="execute()"
    />
  </div>
</template>

<script setup lang="ts">
const { logout } = useAuth();
const { execute, isPending } = useAction(logout);
</script>

<style scoped lang="scss">
.page {
  width: 100%;
}

.logout-button {
  width: 100%;
}
</style>
