<template>
  <fieldset class="fieldset">
    <legend class="legend">{{ label }}</legend>
    <div class="options">
      <label
        v-for="option in options"
        :key="option.value"
        class="option"
      >
        {{ option.label }}
        <input
          v-model="selected"
          :name="nameId"
          :value="option.value"
          type="radio"
          :disabled="disabled"
          class="radio"
        />
      </label>
    </div>
  </fieldset>
</template>

<script setup lang="ts" generic="Variant extends string | number">
export interface VariantOption<V extends string | number> {
  label: string;
  value: V;
}

const selected = defineModel<Variant>({ required: true });

defineProps<{
  label: string;
  options: readonly VariantOption<Variant>[];
  disabled?: boolean;
}>();

const nameId = useId();
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/visually-hidden" as hidden;
@use "@habit-tracker/styles/typography" as typo;

.fieldset {
  margin: 0;
  padding: 0;
  border: none;
}

.legend {
  margin-bottom: 10px;

  @include typo.body-s-regular;
}

.options {
  display: flex;
  gap: 10px;
  width: 100%;
}

.option {
  cursor: pointer;

  display: inline-flex;
  justify-content: center;

  width: 100%;
  padding: 13px;
  border: 1px solid var(--border-color);
  border-radius: 12px;

  text-align: center;

  @include typo.body-s-regular;

  &:has(input:disabled) {
    cursor: auto;
    opacity: 0.5;
  }

  &:hover:not(:has(input:disabled)),
  &:has(input:focus-visible) {
    border-color: var(--primary-color);
  }

  &:has(input:focus-visible) {
    color: var(--primary-color);
  }

  &:has(input:checked) {
    border-color: var(--primary-color);
    background-color: var(--primary-accent-color);

    @include typo.body-s-semibold;
  }
}

.radio {
  @include hidden.visually-hidden;
}
</style>
