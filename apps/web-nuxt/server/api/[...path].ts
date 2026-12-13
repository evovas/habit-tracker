import { defineEventHandler, getRequestURL, proxyRequest } from 'h3';
import { useRuntimeConfig } from 'nuxt/server';

export default defineEventHandler((event) => {
  const { apiUrl } = useRuntimeConfig();
  const { pathname, search } = getRequestURL(event);
  const target = `${apiUrl}${pathname.replace(/^\/api/u, '')}${search}`;

  return proxyRequest(event, target);
});
