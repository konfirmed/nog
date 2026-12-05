/** Build-time mount. Preserve legacy URLs until a validated production cutover. */
export const mounted = process.env.NEXT_PUBLIC_DABANNA_MOUNT === '1';
export const basePath = mounted ? '/names-of-god' : '';
const origin = process.env.NODE_ENV === 'development'
  ? (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
  : mounted ? 'https://dabanna.org' : 'https://namesofgod.kanmiobasa.com';
export const siteUrl = origin + basePath;
/** Raw fetch/asset paths only; Next Link/router apply basePath automatically. */
export function mountedPath(path: string): string {
  return basePath + (path.startsWith('/') ? path : '/' + path);
}
export function absoluteUrl(path = ''): string {
  return siteUrl + (path ? (path.startsWith('/') ? path : '/' + path) : '/');
}
