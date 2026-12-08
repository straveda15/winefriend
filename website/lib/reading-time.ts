/** Estimated reading time in whole minutes, derived from the article body (about 200 words per minute). */
export function readingMinutes(content: string | undefined): number {
  const words = (content ?? "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
