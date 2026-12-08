import { markdownPath } from "./agent-paths";
import { siteUrl } from "./site-url";

export function pageLinks(path: string) {
  return [
    { rel: "canonical", href: siteUrl(path) },
    { rel: "alternate", type: "text/markdown", href: siteUrl(markdownPath(path)) },
  ];
}

export function pageHead(path: string, title: string, description: string, type = "website") {
  const url = siteUrl(path);
  const image = siteUrl("images/hypertray-share.png");
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: pageLinks(path),
  };
}
