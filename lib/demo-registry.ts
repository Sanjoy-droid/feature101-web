export function hasDemoComponent(slug: string): boolean {
  return new Set(["like", "follow", "counter", "copy-to-clipboard"]).has(slug);
}

export function hasLivePreview(slug: string): boolean {
  return new Set([
    "tasks",
    "auth",
    "payments",
    "ai",
    "booking",
    "subscribe",
    "upload",
  ]).has(slug);
}
// isFullPagePreview stays untouched — subscribe correctly excluded, centers like tasks

export function isFullPagePreview(slug: string): boolean {
  return new Set(["auth", "payments", "ai", "booking"]).has(slug);
}
