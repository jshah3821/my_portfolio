import { revalidateTag } from "next/cache";
import { PORTFOLIO_CACHE_TAG } from "@/lib/portfolio";

/**
 * On-demand ISR: `POST /api/revalidate` with header `x-revalidate-secret: <REVALIDATE_SECRET>`
 * regenerates the page in the background after the content JSON changes.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;

  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ revalidated: false, message: "Invalid secret" }, { status: 401 });
  }

  revalidateTag(PORTFOLIO_CACHE_TAG, "max");
  return Response.json({ revalidated: true });
}
