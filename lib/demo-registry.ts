export function hasDemoComponent(slug: string): boolean {
  return new Set(["like", "follow", "counter"]).has(slug);
}

export function hasLivePreview(slug: string): boolean {
  return new Set(["tasks", "auth", "payments", "ai", "booking"]).has(slug);
}

export function isFullPagePreview(slug: string): boolean {
  return new Set(["auth", "payments", "ai", "booking"]).has(slug);
}
