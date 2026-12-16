<template>
  <ToastContainer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
/* stylelint-disable-next-line selector-id-pattern */
#__nuxt {
  height: 100%;
}

html:has(dialog[open]) {
  overflow: hidden;
}
</style>
