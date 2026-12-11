export const washerGuideIds = ["samsung-5c-5e", "samsung-4c-4e", "lg-oe"] as const;

export type WasherGuideId = (typeof washerGuideIds)[number];

export const washerCompletionPrefix = "washer-completions/";

export function washerWeekStart(date: Date) {
  const monday = new Date(date);
  monday.setUTCDate(monday.getUTCDate() - ((monday.getUTCDay() + 6) % 7));
  return monday.toISOString().slice(0, 10);
}
