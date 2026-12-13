<template>
  <AuthForm type="login" />
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  auth: 'guest',
});
</script>
