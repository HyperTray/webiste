export interface Guide {
  status: "draft" | "scheduled" | "published";
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  body: string;
}

declare const __GUIDES__: Guide[];

export const guides = __GUIDES__;

export function formatGuideDate(date: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

export function guideDatePrefix(status: Guide["status"]) {
  if (status === "draft") return "Draft · Planned ";
  if (status === "scheduled") return "Scheduled · ";
  return "";
}
