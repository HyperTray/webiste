export interface SearchPage {
  url: string;
  markdownUrl: string;
  title: string;
  description: string;
  text: string;
}

export function searchSite(pages: SearchPage[], query: string) {
  const tokens = [...new Set(query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])];
  if (!tokens.length) return [];

  return pages.map((page) => {
    const title = page.title.toLowerCase();
    const description = page.description.toLowerCase();
    const text = page.text.toLowerCase();
    const weights = tokens.map((token) =>
      (title.includes(token) ? 5 : 0) +
      (description.includes(token) ? 3 : 0) +
      (text.includes(token) ? 1 : 0),
    );
    return { page, score: weights.every(Boolean) ? weights.reduce((sum, weight) => sum + weight, 0) : 0 };
  }).filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ page }) => page);
}
