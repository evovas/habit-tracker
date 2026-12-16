<template>
  <div class="date-range-selector">
    <button
      type="button"
      :aria-label="`Previous ${type}`"
      class="date-range-selector-button"
      @click="startDate = offsetDate(startDate, -1, type)"
    >
      ‹
    </button>
    <span class="date-range-selector-period">
      {{
        type === 'week'
          ? formatWeekPeriod(
            startDate,
            endDate,
          )
          : dayjs.utc(startDate).format('MMMM YYYY')
      }}
    </span>
    <button
      type="button"
      :aria-label="`Next ${type}`"
      class="date-range-selector-button"
      :disabled="endDate > maxDate"
      @click="startDate = offsetDate(startDate, 1, type)"
    >
      ›
    </button>
  </div>
</template>

<script setup lang="ts">
import { dayjs, getISOEndOfMonth, offsetDate } from '@habit-tracker/core/lib/date';
import { formatWeekPeriod } from '@habit-tracker/core/messages';

const startDate = defineModel<string>({ required: true });

const {
  type,
} = defineProps<{
  type: 'week' | 'month';
  maxDate: string;
}>();

const endDate = computed(() =>
  type === 'week'
    ? offsetDate(startDate.value, 6, 'day')
    : getISOEndOfMonth(startDate.value),
);
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/typography" as typo;
@use "@habit-tracker/styles/breakpoints" as bp;

.date-range-selector {
  display: flex;
  align-items: center;
  color: var(--primary-color);

  @include typo.body-xs-regular;
}

.date-range-selector-period {
  width: 160px;
  text-align: center;
}

.date-range-selector-button {
  @include typo.body-xs-regular;

  padding: 10px;
  padding-bottom: 12px;
  border: none;
  background-color: transparent;

  &:disabled {
    cursor: auto;
    opacity: 0.5;
  }

  @include bp.tablet {
    padding: 20px;
    padding-bottom: 22px;
  }
}
</style>
