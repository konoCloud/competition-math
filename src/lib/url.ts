/** Prefix a site path with the deploy base (e.g. /competition-math on GitHub Pages). */
export const u = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
