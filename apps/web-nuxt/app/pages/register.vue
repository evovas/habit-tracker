<template>
  <AuthForm type="register" />
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  auth: 'guest',
});
</script>
