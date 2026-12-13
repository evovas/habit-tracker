declare module '#app' {
  interface PageMeta {
    heading?: string | (() => string);
    auth?: 'guest' | false;
  }
}

export {};
