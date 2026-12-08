import { useQuery } from "@tanstack/react-query";
import { createFileRoute, useHydrated } from "@tanstack/react-router";
import { ResourcePage } from "@/components/ResourcePage";
import { searchIndexPath, searchPagePath } from "@/lib/agent-paths";
import { searchSite, type SearchPage } from "@/lib/site-search";
import { publicAsset } from "@/lib/site-url";

export const Route = createFileRoute("/search/")({
  validateSearch: (params): { q?: string } => {
    const query = typeof params.q === "string" ? params.q.trim().slice(0, 160) : "";
    return query ? { q: query } : {};
  },
  head: () => ({ meta: [
    { title: "Search HyperTray" },
    { name: "description", content: "Search HyperTray documentation and published guides." },
    { name: "robots", content: "noindex, follow" },
  ] }),
  component: SearchIndex,
});

function SearchIndex() {
  const { q: requestedQuery } = Route.useSearch();
  const hydrated = useHydrated();
  const q = hydrated ? requestedQuery ?? "" : "";
  const index = useQuery({
    queryKey: ["site-search-index"],
    enabled: Boolean(q),
    staleTime: 5 * 60 * 1000,
    retry: false,
    queryFn: async (): Promise<SearchPage[]> => {
      const response = await fetch(publicAsset(searchIndexPath.slice(1)));
      if (!response.ok) throw new Error("Could not load the search index");
      return response.json();
    },
  });
  const results = index.data ? searchSite(index.data, q) : [];

  return (
    <ResourcePage>
      <h1 className="text-4xl font-semibold tracking-tight">Search HyperTray</h1>
      <form method="get" action={publicAsset(searchPagePath.slice(1))} role="search" className="mt-7 max-w-2xl">
        <label htmlFor="site-search" className="block text-sm text-muted-foreground">Search documentation and guides</label>
        <div className="mt-2 flex gap-2">
          <input
            key={q}
            id="site-search"
            name="q"
            type="search"
            defaultValue={q}
            maxLength={160}
            required
            className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
          <button type="submit" className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background">Search</button>
        </div>
      </form>
      <noscript>
        <p className="mt-5 text-muted-foreground">
          Search runs in your browser. The <a className="underline" href={publicAsset(searchIndexPath.slice(1))}>JSON search index</a> is also available.
        </p>
      </noscript>
      {q && (
        <div className="mt-8" aria-live="polite">
          {index.isPending && <p>Loading results…</p>}
          {index.isError && <p>Could not load results. <button className="underline" onClick={() => index.refetch()}>Try again</button></p>}
          {index.isSuccess && (
            results.length ? (
              <ol className="space-y-4">
                {results.map((result) => (
                  <li key={result.url} className="surface-card rounded-xl p-5">
                    <a href={result.url} className="font-semibold hover:underline">{result.title}</a>
                    <p className="mt-2 text-sm text-muted-foreground">{result.description}</p>
                  </li>
                ))}
              </ol>
            ) : <p>No results for “{q}”.</p>
          )}
        </div>
      )}
    </ResourcePage>
  );
}
