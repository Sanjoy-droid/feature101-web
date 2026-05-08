import fs from "fs";
import path from "path";
// import { getLiveFeatures } from "../lib/registry";
import { getAllFeatures as getLiveFeatures } from "../lib/features";
import { getFeature } from "../lib/features";

const OUT_DIR = path.join(process.cwd(), "public/registry");

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const freeFeatures = getLiveFeatures().filter((f) => !f.premium);

  console.log(
    `\n🔨 Generating static registry for ${freeFeatures.length} free features...\n`,
  );

  for (const config of freeFeatures) {
    const feature = getFeature(config.slug);
    if (!feature) {
      console.warn(`  ⚠ Skipping "${config.slug}" — no files found`);
      continue;
    }

    const payload = {
      slug: config.slug,
      name: config.name,
      description: config.description,
      dependencies: config.dependencies ?? [],
      devDependencies: config.devDependencies ?? [],
      shadcnComponents: config.shadcnComponents ?? [],
      installCommands: config.installCommands ?? [],
      postInstall: config.postInstall ?? [],
      files: feature.files.map((f) => ({
        path: f.path.replace(/\.txt$/, ""),
        content: f.content,
      })),
    };

    const outPath = path.join(OUT_DIR, `${config.slug}.json`);
    fs.writeFileSync(outPath, JSON.stringify(payload));
    console.log(
      `  ✓ /registry/${config.slug}.json (${(JSON.stringify(payload).length / 1024).toFixed(1)} KB)`,
    );
  }

  console.log(`\n✅ Registry generation complete.\n`);
}

main().catch((err) => {
  console.error("Registry generation failed:", err);
  process.exit(1);
});
