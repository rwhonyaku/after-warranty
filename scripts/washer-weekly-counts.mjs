import { list } from "@vercel/blob";
import { washerCompletionPrefix, washerGuideIds } from "../lib/washer-guides.ts";

const weeks = new Map();
let cursor;

do {
  const page = await list({ prefix: washerCompletionPrefix, cursor });
  for (const { pathname } of page.blobs) {
    const [week, guide, event] = pathname.slice(washerCompletionPrefix.length).split("/");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || !washerGuideIds.includes(guide) || !event) continue;
    const counts = weeks.get(week) ?? Object.fromEntries(washerGuideIds.map((id) => [id, 0]));
    counts[guide]++;
    weeks.set(week, counts);
  }
  cursor = page.hasMore ? page.cursor : undefined;
} while (cursor);

console.log(["week_start_utc", ...washerGuideIds].join(","));
for (const week of [...weeks.keys()].sort()) {
  console.log([week, ...washerGuideIds.map((id) => weeks.get(week)[id])].join(","));
}
