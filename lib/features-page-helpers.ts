import type { FeatureConfig, FeatureFile } from "@/lib/types";
import { MonitorSmartphone, Boxes, ServerCog, Database } from "lucide-react";

export function inferLayerTag(path: string): string | null {
  const clean = path.replace(/\.txt$/, "");
  if (clean.includes("prisma") || clean.endsWith(".prisma")) return "prisma";
  if (clean.includes(".store.")) return "zustand";
  if (clean.includes(".actions.")) return "server";
  if (
    clean.includes(".hooks.") ||
    clean.endsWith(".tsx") ||
    clean.endsWith(".jsx")
  )
    return "client";
  return null;
}

export const layerDefs = [
  {
    label: "UI Component",
    tag: "client",
    icon: MonitorSmartphone,
    caption: "What the user clicks and types.",
  },
  {
    label: "Hook / Store",
    tag: "zustand",
    icon: Boxes,
    caption: "Updates the screen instantly, before the server replies.",
  },
  {
    label: "Server Action",
    tag: "server",
    icon: ServerCog,
    caption: "Validates and saves the change securely.",
  },
  {
    label: "Prisma Model",
    tag: "prisma",
    icon: Database,
    caption: "Your data, permanently written to the database.",
  },
] as const;

export function getActiveLayerDefs(files: FeatureFile[]) {
  const presentTags = new Set(
    files.map((f) => inferLayerTag(f.path)).filter(Boolean),
  );
  return layerDefs.filter((l) => presentTags.has(l.tag));
}

export function getImportUsageLines(config: FeatureConfig | null | undefined) {
  const importLine = config?.postInstall
    ?.find((s) => s.startsWith("Import:"))
    ?.replace("Import: ", "");

  const usageLines = config?.postInstall
    ?.filter((s) => s.startsWith("Usage:"))
    .map((s) => s.replace("Usage: ", ""));

  return { importLine, usageLines };
}
