import fs from "fs";
import path from "path";
import { Feature, FeatureFile } from "./types";
import { getFeatureBySlug, featureRegistry } from "./registry";

const CONTENT_DIR = path.join(process.cwd(), "content/features");

const BINARY_EXTENSIONS = [".avif", ".webp", ".jpg", ".png", ".svg"];

function getFilesRecursively(
  dir: string,
  basePath: string = "",
): FeatureFile[] {
  const files: FeatureFile[] = [];

  if (!fs.existsSync(dir)) {
    return files;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = basePath ? `${basePath}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      files.push(...getFilesRecursively(fullPath, relativePath));
    } else {
      const isBinary = BINARY_EXTENSIONS.some((ext) =>
        entry.name.endsWith(ext),
      );
      const content = isBinary
        ? fs.readFileSync(fullPath).toString("base64")
        : fs.readFileSync(fullPath, "utf-8");
      files.push({
        name: entry.name,
        path: relativePath,
        content,
        encoding: isBinary ? "base64" : "utf-8",
      });
    }
  }

  return files;
}

export function getFeature(
  slug: string,
  isEntitled: boolean = false,
): Feature | null {
  const config = getFeatureBySlug(slug);
  if (!config) return null;

  const featureDir = path.join(CONTENT_DIR, slug);
  if (!fs.existsSync(featureDir)) return null;

  const locked = !!config.premium && !isEntitled;
  const filesDir = path.join(featureDir, "files");
  const allFiles = getFilesRecursively(filesDir);

  const files = locked
    ? allFiles.map((f) => ({ ...f, content: "" }))
    : allFiles;

  return {
    ...config,
    files,
    locked,
  };
}

export function getAllFeatures(): Feature[] {
  return featureRegistry
    .map((config) => getFeature(config.slug))
    .filter((f): f is Feature => f !== null);
}

export function getAllFeatureSlugs(): string[] {
  return featureRegistry.map((f) => f.slug);
}
