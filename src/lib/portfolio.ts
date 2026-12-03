import { cacheLife, cacheTag } from "next/cache";
import localData from "@/data/portfolio.json";
import type { PortfolioData } from "@/types/portfolio";

export const PORTFOLIO_CACHE_TAG = "portfolio";

/**
 * Single source of content for the whole site.
 *
 * The result is prerendered at build time (SSG) and regenerated in the background
 * once the `portfolio` cache profile's revalidate window passes (ISR), or on demand
 * via `POST /api/revalidate`. Set `PORTFOLIO_DATA_URL` to serve the JSON from a remote
 * source (CMS, Gist, S3...) so content can change without a redeploy.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  "use cache";
  cacheLife("portfolio");
  cacheTag(PORTFOLIO_CACHE_TAG);

  const remoteUrl = process.env.PORTFOLIO_DATA_URL;
  if (remoteUrl) {
    try {
      const response = await fetch(remoteUrl);
      if (response.ok) return (await response.json()) as PortfolioData;
      console.error(`[portfolio] ${remoteUrl} responded ${response.status}, using local data`);
    } catch (error) {
      console.error("[portfolio] Failed to fetch remote data, using local data", error);
    }
  }

  return localData as PortfolioData;
}

export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
