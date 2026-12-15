<template>
  <div class="root">
    <h1 class="title">{{ formText.heading }}</h1>
    <p class="paragraph">{{ formText.paragraph }}</p>

    <form
      class="form"
      novalidate
      method="post"
      @submit="onSubmit"
    >
      <div class="inputs">
        <VeeField v-slot="{ field, errors, meta }" name="email">
          <UiTextInput
            v-bind="field"
            :errors="meta.touched ? errors : undefined"
            :disabled="isPending"
            label="Email"
            placeholder="you@example.com"
            icon="email"
            required
            type="email"
            auto-complete="email"
          />
        </VeeField>
        <VeeField v-slot="{ field, errors, meta }" name="password">
          <UiTextInput
            v-bind="field"
            :errors="meta.touched ? errors : undefined"
            :disabled="isPending"
            label="Password"
            placeholder="Enter your password"
            icon="password"
            required
            type="password"
            :auto-complete="formText.passwordAutocomplete"
            min-length="8"
            max-length="128"
          />
        </VeeField>
      </div>
      <div v-if="formErrors.length" role="alert" class="error-text-wrapper">
        <p v-for="error in formErrors" :key="error" class="error-text">{{ error }}</p>
      </div>
      <p v-if="type === 'register'" class="tnc">
        By creating an account, you agree to Daymark’s Terms of Service and Privacy Policy.
      </p>
      <UiButton
        type="submit"
        variant="primary"
        :text="formText.submitButton"
        :disabled="!isMounted || isPending"
        class="submit-button"
      />
    </form>
    <p class="footnote">
      {{ formText.footnote }}
      <NuxtLink :to="formText.footnoteLinkDestination">
        {{ formText.footnoteLink }}
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
import type { AuthFormSchema } from '@habit-tracker/core/user';
import { parseAuthFormError, zAuthForm } from '@habit-tracker/core/user';
import { toTypedSchema } from '@vee-validate/zod';

const {
  type,
} = defineProps<{
  type: 'login' | 'register';
}>();

const { login, register } = useAuth();

const formText = computed(() => {
  switch (type) {
    case 'login':
      return {
        heading: 'Welcome back',
        paragraph: 'Continue building better days, one check-in at a time.',
        submitButton: 'Log in',
        footnote: 'New to Daymark?',
        footnoteLink: 'Create an account',
        footnoteLinkDestination: '/register',
        passwordAutocomplete: 'current-password',
      };
    case 'register':
      return {
        heading: 'Create your account',
        paragraph: 'Start building routines that make every day count.',
        submitButton: 'Create an account',
        footnote: 'Already have an account?',
        footnoteLink: 'Log in',
        footnoteLinkDestination: '/login',
        passwordAutocomplete: 'new-password',
      };
  }
});

const formErrors = ref<string[]>([]);

const { handleSubmit, values, setErrors } = useForm({
  validationSchema: toTypedSchema(zAuthForm),
  initialValues: {
    email: '',
    password: '',
  },
});
const { isPending, execute } = useAction(
  async (data: AuthFormSchema) => {
    switch (type) {
      case 'login':
        await login(data);
        break;
      case 'register':
        await register(data);
        break;
    }
  },
  {
    onSuccess: async () => {
      await navigateTo('/', { replace: true });
    },
    onError: (error) => {
      if (error.kind === 'api' && error.status < 500) {
        const { body, ...fieldErrors } = parseAuthFormError(error);
        setErrors(fieldErrors);
        formErrors.value = body ?? [];
        return true;
      }
      return false;
    },
  },
);
const onSubmit = handleSubmit(async (data) => {
  await execute(data);
});

watch(values, () => {
  formErrors.value = [];
});

const isMounted = ref(false);
onMounted(() => {
  isMounted.value = true;
});
</script>

<style scoped lang="scss">
@use "@habit-tracker/styles/typography" as typo;

.title {
  margin: 0;

  @include typo.heading-xl-regular;
}

.paragraph {
  margin: 0;
  margin-top: 10px;
  color: var(--content-accent-color);

  @include typo.body-l-paragraph;
}

.form {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-top: 60px;
}

.inputs {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.error-text-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;

  margin-top: 8px;

  color: var(--warning-color);

  @include typo.body-xs-regular;
}

.error-text {
  margin: 0;
  white-space: pre-wrap;
}

.submit-button {
  margin-top: 60px;
}

.tnc + .submit-button {
  margin-top: 0;
}

.tnc,
.footnote {
  margin: 24px 0;
  color: var(--content-accent-color);

  @include typo.body-s-regular;

  a {
    text-decoration: underline;
  }
}

.footnote {
  text-align: center;
}
</style>
