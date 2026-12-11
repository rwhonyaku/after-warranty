import { put } from "@vercel/blob";
import { washerCompletionPrefix, washerGuideIds, washerWeekStart } from "../../../lib/washer-guides";

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin" || (await request.text()) !== "") {
    return new Response(null, { status: 403 });
  }

  const guide = request.headers.get("x-washer-guide");
  const knownGuide = washerGuideIds.find((id) => id === guide);
  if (guide !== null && !knownGuide) return new Response(null, { status: 400 });

  if (knownGuide) {
    try {
      const week = washerWeekStart(new Date());
      await put(`${washerCompletionPrefix}${week}/${knownGuide}/${crypto.randomUUID()}`, "1", {
        access: "private",
        contentType: "text/plain",
      });
    } catch {
      console.error("washer_quote_completion_storage_failed", knownGuide);
      return new Response(null, { status: 503 });
    }
  }

  console.info(`washer_quote_comparison_completed guide=${knownGuide ?? "unknown"}`);
  return new Response(null, { status: 204 });
}
