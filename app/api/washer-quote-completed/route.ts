import { washerGuideIds } from "../../../lib/washer-guides";

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin" || (await request.text()) !== "") {
    return new Response(null, { status: 403 });
  }

  const guide = request.headers.get("x-washer-guide");
  const knownGuide = washerGuideIds.find((id) => id === guide);
  if (guide !== null && !knownGuide) return new Response(null, { status: 400 });

  console.info(`washer_quote_comparison_completed guide=${knownGuide ?? "unknown"}`);
  return new Response(null, { status: 204 });
}
