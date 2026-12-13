<template>
  <label class="label" :class="attrs.class">
    <span class="label-text">{{ label }}</span>
    <span class="input-wrapper">
      <span v-if="icon" class="icon">
        <UiHugeIcon
          :icon="appIcons[icon]"
        />
      </span>
      <input
        v-bind="filteredAttrs"
        v-model="value"
        :type="type === 'number' ? 'text' : type"
        :inputmode="type === 'number' ? 'numeric' : undefined"
        :pattern="type === 'number' ? '[0-9]*' : undefined"
        :aria-invalid="Boolean(errors?.length)"
        :aria-describedby="errors?.length ? errorId : undefined"
        class="input"
      />
    </span>
    <span v-if="errors?.length" :id="errorId" class="errors-wrapper">
      <span v-for="error in errors" :key="error">
        {{ error }}
      </span>
    </span>
  </label>
</template>

<script setup lang="ts">
defineOptions({
  inheritAttrs: false,
});

const value = defineModel<string>();

const {
  type = 'text',
} = defineProps<{
  type?: 'text' | 'number' | 'email' | 'password';
  icon?: IconName;
  label: string;
  errors?: string[];
}>();

const errorId = useId();

const attrs = useAttrs();
const filteredAttrs = computed(() => Object.fromEntries(
  Object.entries(attrs)
    .filter(([key]) => key !== 'class'),
));
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/typography" as typo;

.label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;

  &:has(.errors-wrapper) .input-wrapper {
    border-color: var(--warning-color);

    .icon {
      color: var(--warning-color);
    }
  }
}

.label-text {
  @include typo.body-s-regular;
}

.input-wrapper {
  display: flex;
  gap: 10px;
  align-items: center;

  width: 100%;
  padding: 13px;
  border: 1px solid var(--border-color);
  border-radius: 12px;

  &:focus-within {
    border-color: var(--primary-color);

    .icon {
      color: var(--primary-color);
    }
  }

  &:has(:disabled) {
    opacity: 0.7;
  }
}

.errors-wrapper {
  @include typo.body-xs-regular;

  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--warning-color);
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--content-soft-color);
}

.input {
  @include typo.body-m-regular;

  width: 100%;
  min-width: 0;
  padding: 0;
  border: none;

  color: var(--content-color);

  background-color: transparent;

  &::placeholder {
    color: var(--content-soft-color);
  }

  &:focus {
    outline: none;
  }
}
</style>
