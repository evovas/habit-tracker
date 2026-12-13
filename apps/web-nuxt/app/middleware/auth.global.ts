export default defineNuxtRouteMiddleware(async (to) => {
  const { user, getProfile } = useAuth();

  if (to.meta.auth !== false && user.value === undefined) {
    await getProfile();
  }

  if (to.meta.auth === 'guest' && user.value) {
    return navigateTo('/');
  }
  if (to.meta.auth === undefined && !user.value) {
    return navigateTo('/login');
  }
});
