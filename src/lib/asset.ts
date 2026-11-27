/**
 * Resolve a public asset against Vite's base URL.
 *
 * The site is published under a sub-path on GitHub Pages
 * (`/elan-beauty-studio/`), so absolute `/images/...` paths from source
 * would break there. `import.meta.env.BASE_URL` is `/` in development and
 * `/elan-beauty-studio/` in the Pages build.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
