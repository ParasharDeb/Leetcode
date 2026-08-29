/** Default landing route once a session exists. */
export const DEFAULT_REDIRECT = "/";

/**
 * `?next=` comes from the URL, so it is only honoured when it is an in-app
 * path. Anything protocol-relative or absolute would be an open redirect.
 */
export function resolveRedirect(next: string | string[] | undefined): string {
  if (typeof next !== "string") {
    return DEFAULT_REDIRECT;
  }
  if (!next.startsWith("/") || next.startsWith("//")) {
    return DEFAULT_REDIRECT;
  }
  return next;
}
