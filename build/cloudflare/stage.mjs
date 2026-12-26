import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
} from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const output = "output/gallery";
const staging = "output/cloudflare";
const maxAssetBytes = 25 * 1024 * 1024;
const originalDownloads = `media${sep}original${sep}`;

function stageAsset(path) {
  const source = join(output, path);
  const target = join(staging, path);
  const size = statSync(source).size;
  mkdirSync(dirname(target), { recursive: true });

  if (size <= maxAssetBytes) {
    copyFileSync(source, target);
    return;
  }

  if (!path.startsWith(originalDownloads) || !/\.jpe?g$/i.test(path)) {
    throw new Error(`${source} exceeds the 25 MiB Cloudflare asset limit.`);
  }

  for (const quality of [95, 90, 85, 80]) {
    execFileSync("gm", ["convert", source, "-quality", String(quality), target], {
      stdio: "inherit",
    });
    const compressed = statSync(target).size;
    if (compressed <= maxAssetBytes) {
      console.log(`Recompressed ${path}: ${size} -> ${compressed} bytes (quality ${quality})`);
      return;
    }
  }

  throw new Error(`${source} still exceeds 25 MiB at JPEG quality 80.`);
}

rmSync(staging, { recursive: true, force: true });

try {
  if (!statSync(join(output, "index.html")).isFile()) {
    throw new Error(`${output}/index.html is not a file.`);
  }
  let hasPhotoDownloads = false;
  for (const entry of readdirSync(output, { recursive: true, withFileTypes: true })) {
    if (entry.isDirectory() || entry.name === ".DS_Store") continue;
    const path = relative(output, join(entry.parentPath, entry.name));
    if (!entry.isFile()) {
      throw new Error(`Cannot stage non-file asset: ${path}`);
    }
    if (path.startsWith(originalDownloads)) hasPhotoDownloads = true;
    stageAsset(path);
  }
  if (!hasPhotoDownloads) {
    throw new Error(`No photo downloads in ${output}. Build the gallery with at least one photo before publishing.`);
  }
} catch (error) {
  rmSync(staging, { recursive: true, force: true });
  throw error;
}
