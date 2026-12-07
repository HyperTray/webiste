export interface Guide {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  body: string;
}

declare const __PUBLISHED_GUIDES__: Guide[];

export const guides = __PUBLISHED_GUIDES__;

export function formatGuideDate(date: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
