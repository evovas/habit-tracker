<template>
  <dialog
    ref="dialog"
    :aria-labelledby="title ? titleId : undefined"
    :aria-describedby="description ? descriptionId : undefined"
    class="modal"
    @close="handleClose"
    @cancel="(evt) => {
      if (persistent) {
        evt.preventDefault();
      }
    }"
  >
    <div
      v-if="open"
      class="modal-content"
      :class="contentWrapperClass"
    >
      <div class="header">
        <div class="text-wrapper">
          <h2
            v-if="title"
            :id="titleId"
            class="title"
          >
            {{ title }}
          </h2>
          <p
            v-if="description"
            :id="descriptionId"
            class="description"
          >
            {{ description }}
          </p>
        </div>
        <button
          v-if="!persistent"
          aria-label="Close modal"
          type="button"
          class="close-button"
          @click="dialogEl?.close()"
        >
          <UiHugeIcon :icon="appIcons.close" />
        </button>
      </div>
      <div v-if="$slots.default" class="content">
        <slot :close="close" />
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
const {
  open,
} = defineProps<{
  persistent?: boolean;
  open: boolean;
  title?: string;
  description?: string;
  contentWrapperClass?: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

defineSlots<{
  default: ({ close }: { close: () => void }) => unknown;
}>();

const titleId = useId();
const descriptionId = useId();

const dialogEl = useTemplateRef<HTMLDialogElement>('dialog');

watch(
  () => open,
  (newValue) => {
    if (!dialogEl.value) {
      return;
    }
    if (newValue && !dialogEl.value.open) {
      dialogEl.value.showModal();
    } else if (!newValue && dialogEl.value.open) {
      dialogEl.value.close();
    }
  },
);

const close = () => {
  dialogEl.value?.close();
};

const handleClose = () => {
  if (open) {
    emit('close');
  }
};

onMounted(() => {
  if (open) {
    dialogEl.value?.showModal();
  }
});
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/typography" as typo;

.modal {
  &::backdrop {
    background-color: var(--modal-backdrop-color);
    backdrop-filter: blur(5px);
  }

  &:modal {
    overflow-y: auto;

    max-width: calc(100% - 12px * 2);
    max-height: calc(100% - 12px * 2);
    margin: auto;
    padding: 22px;
    border: none;
    border-radius: 16px;

    color: var(--content-color);

    background-color: var(--card-background-color);
  }
}

.modal-content {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.header {
  display: flex;
  gap: 22px;
  align-items: flex-start;
  justify-content: space-between;

  &:not(:has(.close-button)) {
    padding-right: calc(33px + 22px);
  }
}

.text-wrapper {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: max-content;
}

.title {
  @include typo.heading-l-regular;

  margin: 0;
}

.description {
  @include typo.body-s-regular;

  margin: 0;
  color: var(--content-accent-color);
}

.close-button {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;

  padding: 7px;
  border: none;
  border-radius: 12px;

  color: var(--content-accent-color);

  background-color: var(--canvas-color);

  &:hover,
  &:focus-visible {
    color: var(--primary-hover-color);
  }
}

.content {
  overflow-y: auto;
}
</style>
