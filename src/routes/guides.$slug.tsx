import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import Markdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ResourcePage } from "@/components/ResourcePage";
import { formatGuideDate, guides } from "@/lib/guides";
import { pageHead } from "@/lib/page-head";
import { guidePath } from "@/lib/site-pages";
import { publicAsset, siteUrl } from "@/lib/site-url";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const guide = guides.find(({ slug }) => slug === params.slug);
    if (!guide) throw notFound();
    return guide;
  },
  head: ({ loaderData: guide }) => {
    if (!guide) return {};
    const path = guidePath(guide.slug);
    return {
      ...pageHead(path, `${guide.title} | HyperTray`, guide.description, "article"),
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          mainEntityOfPage: siteUrl(path),
          headline: guide.title,
          description: guide.description,
          author: { "@type": "Person", name: guide.author },
          datePublished: guide.publishedAt,
          dateModified: guide.updatedAt ?? guide.publishedAt,
        }).replace(/</g, "\\u003c"),
      }],
    };
  },
  component: GuideArticle,
});

function GuideArticle() {
  const guide = Route.useLoaderData();
  return (
    <ResourcePage>
      <Link to="/guides/" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
        All guides
      </Link>
      <article className="mt-6">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{guide.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          {guide.author} · <time dateTime={guide.publishedAt}>{formatGuideDate(guide.publishedAt)}</time>
          {guide.updatedAt && <> · Updated <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time></>}
        </p>
        <div className="guide-content mt-8">
          <Markdown
            remarkPlugins={[remarkGfm]}
            skipHtml
            urlTransform={(url) => {
              const safeUrl = defaultUrlTransform(url);
              return safeUrl.startsWith("/") && !safeUrl.startsWith("//")
                ? publicAsset(safeUrl.slice(1))
                : safeUrl;
            }}
          >
            {guide.body}
          </Markdown>
        </div>
      </article>
    </ResourcePage>
  );
}
