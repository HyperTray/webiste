import { REPO_URL } from "./links.ts";

export interface HyperTrayRelease {
  version: string;
  downloadUrl: string;
}

interface GitHubAsset {
  name: string;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name: string;
  assets: GitHubAsset[];
}

const RELEASE_API = "https://api.github.com/repos/HyperTray/hypertray/releases/latest";

export async function fetchLatestRelease(token?: string): Promise<HyperTrayRelease> {
  const response = await fetch(RELEASE_API, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub Releases returned HTTP ${response.status}`);

  const release: GitHubRelease = await response.json();
  const version = release.tag_name.replace(/^v/, "");
  const name = `HyperTray-${version}.zip`;
  const downloadUrl = `${REPO_URL}/releases/download/${encodeURIComponent(release.tag_name)}/${name}`;
  if (!release.assets.some((asset) => asset.name === name && asset.browser_download_url === downloadUrl)) {
    throw new Error(`GitHub release ${release.tag_name} is missing the HyperTray ZIP`);
  }

  return { version, downloadUrl };
}
