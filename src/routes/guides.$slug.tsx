import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import Markdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";
import { ResourcePage } from "@/components/ResourcePage";
import { formatGuideDate, guideDatePrefix, guides } from "@/lib/guides";
import { pageHead } from "@/lib/page-head";
import { guidePath } from "@/lib/site-pages";
import { publicAsset, siteUrl } from "@/lib/site-url";

import type { GuideImage } from "../../scripts/guide-assets";

declare const __GUIDE_IMAGES__: Record<string, GuideImage>;

// A cached image can finish before hydration. Leave native rendering intact
// without JavaScript and reveal failed images so their alt text stays visible.
function revealWhenReady(img: HTMLImageElement | null) {
  if (!img) return;
  const frame = img.parentElement!;
  frame.classList.add("loading");
  let active = true;
  const reveal = () => {
    if (!active) return;
    frame.classList.replace("loading", "ready");
  };
  img.decode().then(reveal, reveal);
  return () => { active = false; };
}

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const guide = guides.find(({ slug }) => slug === params.slug);
    if (!guide) throw notFound();
    return guide;
  },
  head: ({ loaderData: guide }) => {
    if (!guide) return {};
    const path = guidePath(guide.slug);
    const head = pageHead(path, `${guide.title} | HyperTray`, guide.description, "article");
    if (guide.status !== "published") {
      return { ...head, meta: [...head.meta, { name: "robots", content: "noindex" }] };
    }
    return {
      ...head,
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
          {guide.author} · {guideDatePrefix(guide.status)}<time dateTime={guide.publishedAt}>{formatGuideDate(guide.publishedAt)}</time>
          {guide.updatedAt && <> · Updated <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time></>}
        </p>
        <div className="guide-content mt-8">
          <Markdown
            remarkPlugins={[remarkGfm]}
            skipHtml
            components={{
              img: ({ node: _node, src, alt, ...props }) => {
                const base = publicAsset("");
                const image = typeof src === "string" && src.startsWith(base)
                  ? __GUIDE_IMAGES__[src.slice(base.length)] : undefined;
                if (!image) return <img src={src} alt={alt} {...props} />;
                return (
                  <span key={image.path} className="guide-image" style={{ width: image.width }}>
                    <img ref={revealWhenReady} src={publicAsset(image.path)} alt={alt}
                      width={image.width} height={image.height} decoding="async" />
                    <span aria-hidden="true" className="guide-preview"
                      style={{ backgroundImage: `url(${image.preview})` }} />
                  </span>
                );
              },
              a: ({ node: _node, href, children, ...props }) => {
                // A related guide may still be in review when this one goes live.
                const prefix = publicAsset("guides/");
                if (href?.startsWith(prefix)) {
                  const slug = href.slice(prefix.length).split(/[/?#]/)[0];
                  if (slug && !guides.some((item) => item.slug === slug)) return <>{children}</>;
                }
                const scriptDownload = href?.startsWith(publicAsset("images/guides/")) && href.endsWith(".sh");
                return <a href={href} {...props} download={scriptDownload || undefined}>{children}</a>;
              },
            }}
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
