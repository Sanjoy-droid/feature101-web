"use client";
import { useSyncExternalStore } from "react";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

const STORAGE_KEY = "feature101-pm";
const EVENT_KEY = "feature101-pm-change";
const DEFAULT_PM: PackageManager = "npm";

function isValidPm(value: string | null): value is PackageManager {
  return (
    value === "pnpm" || value === "npm" || value === "yarn" || value === "bun"
  );
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT_KEY, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT_KEY, callback);
  };
}

function getSnapshot(): PackageManager {
  const stored = localStorage.getItem(STORAGE_KEY);
  return isValidPm(stored) ? stored : DEFAULT_PM;
}

function getServerSnapshot(): PackageManager {
  return DEFAULT_PM;
}

export function usePackageManager() {
  const pm = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setPackageManager = (next: PackageManager) => {
    localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(EVENT_KEY));
  };

  return [pm, setPackageManager] as const;
}
