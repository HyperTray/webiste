import { useQuery } from "@tanstack/react-query";
import { fetchLatestRelease, type HyperTrayRelease } from "./github-release";

declare const __HYPERTRAY_RELEASE__: HyperTrayRelease;

export const releaseAtBuild = __HYPERTRAY_RELEASE__;

export function useRelease() {
  const { data } = useQuery({
    queryKey: ["hypertray-release"],
    queryFn: () => fetchLatestRelease(),
    initialData: releaseAtBuild,
    initialDataUpdatedAt: 0,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
  return data;
}
