<template>
  <UiModal
    :persistent="pending"
    :open="open"
    :title="title"
    :description="description"
    @close="$emit('cancel')"
  >
    <div class="buttons">
      <UiButton
        :text="cancelButtonText"
        variant="secondary"
        :disabled="pending"
        @click="$emit('cancel')"
      />
      <UiButton
        :text="confirmButtonText"
        :variant="variant"
        :disabled="pending"
        @click="$emit('confirm')"
      />
    </div>
  </UiModal>
</template>

<script setup lang="ts">
const {
  confirmButtonText = 'Confirm',
  cancelButtonText = 'Cancel',
  variant = 'primary',
} = defineProps<{
  open: boolean;
  title: string;
  description: string;
  pending?: boolean;
  confirmButtonText?: string;
  cancelButtonText?: string;
  variant?: 'primary' | 'warning';
}>();

defineEmits<{
  cancel: [];
  confirm: [];
}>();
</script>

<style scoped lang="scss">
.buttons {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}
</style>
