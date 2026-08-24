import fs from "fs";
import path from "path";
import { getAllFeatures as getLiveFeatures } from "../lib/features";
import { getFeature } from "../lib/features";

const OUT_DIR = path.join(process.cwd(), "public/registry");
const FILES_OUT_DIR = path.join(process.cwd(), "public/registry/files");

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const freeFeatures = getLiveFeatures().filter((f) => !f.premium);
  console.log(
    `\n🔨 Generating static registry for ${freeFeatures.length} free features...\n`,
  );

  for (const config of freeFeatures) {
    const feature = getFeature(config.slug, false);
    if (!feature) {
      console.warn(`  ⚠ Skipping "${config.slug}" — no files found`);
      continue;
    }

    const slugFilesDir = path.join(FILES_OUT_DIR, config.slug);

    const mappedFiles = feature.files.map((f) => {
      const cleanPath = f.path.replace(/\.txt$/, "");

      if (f.encoding === "base64") {
        // write binary file to public/registry/files/<slug>/<filename>
        fs.mkdirSync(slugFilesDir, { recursive: true });
        const outPath = path.join(slugFilesDir, f.name);
        fs.writeFileSync(outPath, Buffer.from(f.content, "base64"));

        return {
          path: cleanPath,
          encoding: "binary" as const,
          url: `https://www.feature101.dev/registry/files/${config.slug}/${f.name}`,
        };
      }

      return {
        path: cleanPath,
        content: f.content,
      };
    });

    const payload = {
      slug: config.slug,
      name: config.name,
      description: config.description,
      dependencies: config.dependencies ?? [],
      devDependencies: config.devDependencies ?? [],
      shadcnComponents: config.shadcnComponents ?? [],
      installCommands: config.installCommands ?? {
        npm: [],
        pnpm: [],
        yarn: [],
        bun: [],
      },
      postInstall: config.postInstall ?? [],
      files: mappedFiles,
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
