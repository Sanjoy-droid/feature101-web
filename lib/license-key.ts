import { randomBytes } from "crypto";

/**
 * Generates an opaque, URL-safe license key.
 * Format: f101_live_<32 random chars> — prefixed so it's self-describing
 * in support requests/logs without exposing anything sensitive.
 */
export function generateLicenseKey(): string {
  const raw = randomBytes(24).toString("base64url");
  return `f101_live_${raw}`;
}
