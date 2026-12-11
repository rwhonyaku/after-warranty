export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin" || (await request.text()) !== "") {
    return new Response(null, { status: 403 });
  }

  console.info("washer_quote_comparison_completed");
  return new Response(null, { status: 204 });
}
