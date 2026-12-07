declare const __SITE_URL__: string;

export function siteUrl(path: string) {
  return new URL(path.replace(/^\//, ""), __SITE_URL__).href;
}

export function publicAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path}`;
}
