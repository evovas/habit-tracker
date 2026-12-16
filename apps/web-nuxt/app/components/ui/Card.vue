<template>
  <component
    :is="els.wrapper"
    class="card"
    :class="{ 'with-shadow': shadowOnHover }"
  >
    <component
      :is="els.header"
      v-if="title || description || $slots.details"
    >
      <component :is="els.title" v-if="title">{{ title }}</component>
      <component :is="els.paragraph" v-if="description">{{ description }}</component>
      <component :is="els.details" v-if="$slots.details">
        <slot name="details" />
      </component>
    </component>
    <component
      :is="els.wrapper"
      class="content"
      :class="contentWrapperClass"
    >
      <slot />
    </component>
  </component>
</template>

<script setup lang="ts">
const {
  as = 'div',
  title,
  description,
} = defineProps<{
  shadowOnHover?: boolean;
  as?: 'div' | 'span';
  title?: string;
  description?: string;
  contentWrapperClass?: string;
}>();

defineSlots<{
  details: () => unknown;
  default: () => unknown;
}>();

const els = computed(() => as === 'div'
  ? {
      wrapper: 'div',
      header: 'header',
      title: 'h3',
      paragraph: 'p',
      details: 'div',
    }
  : {
      wrapper: 'span',
      header: 'span',
      title: 'span',
      paragraph: 'span',
      details: 'span',
    },
);
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/breakpoints" as bp;

.card {
  padding: 18px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background-color: var(--card-background-color);

  @include bp.tablet {
    padding: 22px;
  }
}

.with-shadow:hover {
  box-shadow: 0 8px 24px rgb(40 41 90 / 0);
  transition: box-shadow 0.15s ease-in-out;

  &:hover {
    box-shadow: 0 8px 24px rgb(40 41 90 / 0.0784);
  }
}

.content {
  width: 100%;
}
</style>
