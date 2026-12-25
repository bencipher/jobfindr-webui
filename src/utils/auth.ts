export const loginConfigured = Boolean(
  import.meta.env.VITE_AUTH0_DOMAIN && import.meta.env.VITE_AUTH0_CLIENT_ID &&
  import.meta.env.VITE_AUTH0_CALLBACK_URL
);
export const applyConfigured = loginConfigured && Boolean(import.meta.env.VITE_AUTH0_AUDIENCE);

// Only resume local SPA routes after Auth0 completes the redirect.
export function loginReturnPath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/")) return "/";
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin ||
        !/^\/(?:jobs?|add-job|feedback|about)?(?:\/[\w-]+){0,2}$/.test(url.pathname)) return "/";
    return url.pathname + url.search + url.hash;
  } catch {
    return "/";
  }
}
