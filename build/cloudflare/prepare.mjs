import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, renameSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const output = "output";
const maxAssetBytes = 25 * 1024 * 1024;
const originalDownloads = `media${sep}original${sep}`;

function fitAsset(path) {
  const source = join(output, path);
  const size = statSync(source).size;
  if (size <= maxAssetBytes) return;

  if (!path.startsWith(originalDownloads) || !/\.jpe?g$/i.test(path)) {
    throw new Error(`${source} exceeds the 25 MiB Cloudflare asset limit.`);
  }

  const temp = mkdtempSync(".cache/jpeg-");
  const candidate = join(temp, "download.jpg");
  try {
    for (const quality of [95, 90, 85, 80]) {
      execFileSync("gm", ["convert", source, "-quality", String(quality), candidate], {
        stdio: "inherit",
      });
      const compressed = statSync(candidate).size;
      if (compressed <= maxAssetBytes) {
        renameSync(candidate, source);
        console.log(`Recompressed ${path}: ${size} -> ${compressed} bytes (quality ${quality})`);
        return;
      }
    }
    throw new Error(`${source} still exceeds 25 MiB at JPEG quality 80.`);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

if (!statSync(join(output, "index.html")).isFile()) {
  throw new Error(`${output}/index.html is not a file.`);
}

let hasPhotoDownloads = false;
for (const entry of readdirSync(output, { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory()) continue;
  const file = join(entry.parentPath, entry.name);
  const path = relative(output, file);
  if (entry.name === ".DS_Store") {
    rmSync(file);
    continue;
  }
  if (!entry.isFile()) {
    throw new Error(`Cannot publish non-file asset: ${path}`);
  }
  if (path.startsWith(originalDownloads)) hasPhotoDownloads = true;
  fitAsset(path);
}
if (!hasPhotoDownloads) {
  throw new Error(`No photo downloads in ${output}. Add at least one photo before building.`);
}
