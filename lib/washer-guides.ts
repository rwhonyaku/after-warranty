export const washerGuideIds = ["samsung-5c-5e", "samsung-4c-4e", "lg-oe"] as const;

export type WasherGuideId = (typeof washerGuideIds)[number];
