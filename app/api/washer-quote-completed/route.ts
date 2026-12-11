export function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin" || request.body !== null) {
    return new Response(null, { status: 403 });
  }

  console.info("washer_quote_comparison_completed");
  return new Response(null, { status: 204 });
}
