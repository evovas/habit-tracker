<template>
  <component
    :is="component"
    v-bind="{ ...asAttrs, ...filteredAttrs }"
    class="button"
    :class="classes"
    :aria-label="ariaLabel"
  >
    <UiHugeIcon
      v-if="props.icon"
      :icon="appIcons[props.icon]"
      :size="17"
    />
    {{ props.iconOnly ? '' : props.text }}
  </component>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components';
import type { RouteLocationRaw } from '#vue-router';
import type { IconName } from '~/utils/icons.ts';

interface UIButtonBaseProps {
  text: string;
  icon?: IconName | null;
  variant?: 'primary' | 'secondary' | 'warning' | 'ghost';
  iconOnly?: boolean;
}

interface UIButtonButtonProps extends UIButtonBaseProps {
  renderAs?: 'button';
  type?: 'button' | 'submit';
  disabled?: boolean;
  to?: never;
}

interface UIButtonNuxtLinkProps extends UIButtonBaseProps {
  renderAs: 'nuxt-link';
  to: RouteLocationRaw;
  type?: never;
}

type UIButtonProps
  = UIButtonButtonProps
    | UIButtonNuxtLinkProps;

defineOptions({
  inheritAttrs: false,
});

// oxlint-disable-next-line vue/define-props-destructuring
const props = withDefaults(defineProps<UIButtonProps>(), {
  variant: 'primary',
});

const classes = computed(() => [
  props.variant,
  { 'icon-only': props.iconOnly },
]);
const ariaLabel = computed(() => props.iconOnly ? props.text : undefined);

const attrs = useAttrs();
const filteredAttrs = Object.fromEntries(
  Object.entries(attrs)
    .filter(([key]) => key !== 'disabled'),
);
const asAttrs = computed(() => {
  switch (props.renderAs) {
    case 'nuxt-link':
      return {
        to: props.to,
      };
    default:
      return {
        type: props.type,
        disabled: props.disabled,
      };
  }
});
const component = computed(() => {
  switch (props.renderAs) {
    case 'nuxt-link':
      return NuxtLink;
    default:
      return 'BUTTON';
  }
});
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/typography" as typo;

.button {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  justify-content: center;

  padding: 14px 18px;
  border-radius: 12px;

  @include typo.body-m-regular;

  &:focus-visible {
    outline: 2px solid var(--primary-color);
  }

  &:disabled {
    cursor: auto;
    opacity: 0.5;
  }
}

.primary {
  border: 1px solid var(--primary-color);
  color: var(--white);
  background-color: var(--primary-color);

  &:hover:not(:disabled),
  &:focus-visible:not(:disabled) {
    border-color: var(--primary-hover-color);
    background-color: var(--primary-hover-color);
  }

  &:active:not(:disabled) {
    border-color: var(--primary-active-color);
    background-color: var(--primary-active-color);
  }
}

.secondary {
  border: 1px solid var(--border-color);
  color: var(--content-color);
  background-color: var(--card-background-color);

  &:hover:not(:disabled),
  &:focus-visible:not(:disabled) {
    border-color: var(--border-hover-color);
    color: var(--primary-hover-color);
  }

  &:active:not(:disabled) {
    border-color: var(--border-active-color);
    color: var(--primary-active-color);
  }
}

.warning {
  border: 1px solid var(--warning-color);
  color: var(--white);
  background-color: var(--warning-color);

  &:hover:not(:disabled),
  &:focus-visible:not(:disabled) {
    border-color: var(--warning-hover-color);
    background-color: var(--warning-hover-color);
  }

  &:active:not(:disabled) {
    border-color: var(--warning-active-color);
    background-color: var(--warning-active-color);
  }
}

.ghost {
  border: 1px solid transparent;
  color: var(--content-color);
  background-color: transparent;

  &:hover:not(:disabled),
  &:focus-visible:not(:disabled) {
    color: var(--primary-hover-color);
  }

  &:active:not(:disabled) {
    color: var(--primary-active-color);
  }
}

.icon-only {
  padding: 11px;
}
</style>
