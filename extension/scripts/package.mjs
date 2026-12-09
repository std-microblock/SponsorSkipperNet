/**
 * Cross-platform packager for SponsorSkipperNet browser extensions.
 *
 * Produces POSIX-compliant ZIP/XPI archives (forward-slash paths, DEFLATE level 9,
 * zero external `zip` binary dependency so Windows, macOS, and Linux CI behave identically):
 *   - Chrome:         sponsorskippernet-chrome-<version>.zip
 *   - Firefox:        sponsorskippernet-firefox-<version>.xpi
 *   - Firefox Source: sponsorskippernet-firefox-source-<version>.zip (for AMO review)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
import {
  buildTarget,
  getDistDirForTarget,
  readBaseManifest,
  rootDir,
  VALID_TARGETS,
} from "./build.mjs";

const MAX_ARCHIVE_BYTES = 60 * 1024 * 1024;
const MAX_SOURCE_ARCHIVE_BYTES = 180 * 1024 * 1024;
const REQUIRED_MODEL_FILES = [
  "sensevoice_encoder.onnx",
  "sponsor_head.onnx",
  "sensevoice_cmvn.json",
  "sponsor_head_meta.json",
];

// Precomputed IEEE 802.3 CRC-32 lookup table
const CRC32_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC32_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosTimeDate(date) {
  const year = Math.max(1980, Math.min(2107, date.getFullYear()));
  const dosDate = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  const dosTime =
    (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  return { dosTime, dosDate };
}

function collectFilesRecursive(baseDir, relPrefix = "") {
  const results = [];
  const entries = fs
    .readdirSync(path.join(baseDir, relPrefix), { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    const full = path.join(baseDir, rel);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(baseDir, rel));
    } else if (entry.isFile()) {
      results.push({ rel, full });
    }
  }
  return results;
}

function writeZipEntries(entries, outputPath) {
  if (entries.length === 0) {
    throw new Error(`[package] No entries to archive for ${outputPath}`);
  }

  const sorted = [...entries].sort((a, b) => a.rel.localeCompare(b.rel));
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const { rel, data, mtime } of sorted) {
    const nameBuf = Buffer.from(rel.replace(/\\/g, "/"), "utf8");
    const rawData = Buffer.isBuffer(data) ? data : Buffer.from(data, "utf8");
    const checksum = crc32(rawData);
    const deflated = zlib.deflateRawSync(rawData, { level: 9 });
    const useDeflate = deflated.length < rawData.length;
    const payload = useDeflate ? deflated : rawData;
    const method = useDeflate ? 8 : 0;
    const { dosTime, dosDate } = toDosTimeDate(mtime ?? new Date());

    // Local file header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0); // signature
    localHeader.writeUInt16LE(20, 4); // version needed (2.0)
    localHeader.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(rawData.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28); // extra len

    localParts.push(localHeader, nameBuf, payload);

    // Central directory header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0); // signature
    centralHeader.writeUInt16LE(0x0314, 4); // version made by (UNIX, 2.0)
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0x0800, 8); // UTF-8 flag
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(rawData.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30); // extra len
    centralHeader.writeUInt16LE(0, 32); // comment len
    centralHeader.writeUInt16LE(0, 34); // disk start
    centralHeader.writeUInt16LE(0, 36); // internal attrs
    centralHeader.writeUInt32LE((0o100644 << 16) >>> 0, 38); // external attrs (-rw-r--r--)
    centralHeader.writeUInt32LE(offset, 42); // relative offset of local header

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDirSize = centralParts.reduce((acc, b) => acc + b.length, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4); // disk number
  eocd.writeUInt16LE(0, 6); // start disk
  eocd.writeUInt16LE(sorted.length, 8);
  eocd.writeUInt16LE(sorted.length, 10);
  eocd.writeUInt32LE(centralDirSize, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20); // comment len

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  const archiveBuf = Buffer.concat([...localParts, ...centralParts, eocd]);
  fs.writeFileSync(outputPath, archiveBuf);
  return { outputPath, bytes: archiveBuf.length, fileCount: sorted.length };
}

export function createZipArchive(sourceDir, outputPath) {
  const files = collectFilesRecursive(sourceDir);
  if (files.length === 0) {
    throw new Error(`[package] No files found in ${sourceDir}`);
  }

  for (const { rel } of files) {
    if (rel.endsWith(".map")) {
      throw new Error(`[package] Unexpected sourcemap found in production build: ${rel}`);
    }
  }

  const entries = files.map(({ rel, full }) => ({
    rel,
    data: fs.readFileSync(full),
    mtime: fs.statSync(full).mtime,
  }));
  return writeZipEntries(entries, outputPath);
}

function buildAmoReadme(version) {
  return [
    `# SponsorSkipperNet v${version} — Firefox MV3 Source Code Build Guide`,
    "",
    "This archive contains the complete, unminified TypeScript source code, build scripts,",
    "static assets, and bundled local ONNX audio model weights required to reproduce the",
    `Firefox MV3 extension archive (\`sponsorskippernet-firefox-${version}.xpi\`).`,
    "",
    "## Environment Requirements",
    "",
    "- **Operating System**: Linux, macOS, or Windows",
    "- **Node.js**: v22+ or v24+ (tested on Node.js 24 LTS)",
    "- **Package Manager**: `pnpm` v10 or v11 (e.g., `corepack enable && corepack prepare pnpm@11 --activate`)",
    "",
    "## Reproduce the Exact Build",
    "",
    "Extract this ZIP archive into an empty directory and run:",
    "",
    "```bash",
    "pnpm install --frozen-lockfile",
    "pnpm run build:firefox",
    "```",
    "",
    "The compiled extension directory is written to `dist-firefox/` and matches the contents",
    `of \`sponsorskippernet-firefox-${version}.xpi\` file-for-file.`,
    "",
    "To also generate the `.xpi` archive locally:",
    "",
    "```bash",
    `pnpm run package:firefox -- --skip-build --out-dir=./out --version=${version}`,
    "```",
    "",
    "To optionally run type-checking and unit tests:",
    "",
    "```bash",
    "pnpm run typecheck",
    "pnpm run test",
    "```",
    "",
    "## Notes on Bundled Assets",
    "",
    "- `public/models/*.onnx` and `public/models/*.json` are the pre-trained local ONNX",
    "  audio inference weights (SenseVoice encoder + SponsorSkipperNet head) bundled inside",
    "  the extension so all detection runs 100% offline with zero network calls.",
    "- `dist-firefox/ort/ort-wasm-simd-threaded.asyncify.{mjs,wasm}` are copied verbatim",
    "  from the `onnxruntime-web` npm dependency during `pnpm run build:firefox`.",
    "",
  ].join("\n");
}

export function createFirefoxSourceArchive(extensionRoot, outputPath, version = "0.0.0") {
  const modelsDir = path.join(extensionRoot, "public", "models");
  const missingModels = REQUIRED_MODEL_FILES.filter(
    (name) => !fs.existsSync(path.join(modelsDir, name))
  );
  if (missingModels.length > 0) {
    throw new Error(
      `[package:firefox:source] Missing model file(s) in public/models/: ${missingModels.join(", ")}. Run \`node ../scripts/sync-weights.mjs\` first.`
    );
  }

  const rootFiles = [
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "tsconfig.json",
    "vitest.config.ts",
  ];
  const includeDirs = ["src", "public", "scripts", "tests"];
  const skipFileNames = new Set([".DS_Store", "Thumbs.db"]);

  const entries = [];
  for (const rel of rootFiles) {
    const full = path.join(extensionRoot, rel);
    if (!fs.existsSync(full)) {
      throw new Error(`[package:firefox:source] Missing required root file: ${full}`);
    }
    entries.push({
      rel,
      data: fs.readFileSync(full),
      mtime: fs.statSync(full).mtime,
    });
  }

  const licensePath = path.resolve(extensionRoot, "..", "LICENSE");
  if (fs.existsSync(licensePath)) {
    entries.push({
      rel: "LICENSE",
      data: fs.readFileSync(licensePath),
      mtime: fs.statSync(licensePath).mtime,
    });
  }

  for (const dirName of includeDirs) {
    const dirPath = path.join(extensionRoot, dirName);
    if (!fs.existsSync(dirPath)) continue;
    for (const { rel, full } of collectFilesRecursive(dirPath)) {
      const baseName = path.basename(rel);
      if (skipFileNames.has(baseName) || rel.endsWith(".map")) {
        continue;
      }
      entries.push({
        rel: `${dirName}/${rel}`,
        data: fs.readFileSync(full),
        mtime: fs.statSync(full).mtime,
      });
    }
  }

  entries.push({
    rel: "README_BUILD.md",
    data: Buffer.from(buildAmoReadme(version), "utf8"),
    mtime: new Date(),
  });

  const result = writeZipEntries(entries, outputPath);
  if (result.bytes > MAX_SOURCE_ARCHIVE_BYTES) {
    throw new Error(
      `[package:firefox:source] Archive exceeds ${Math.round(MAX_SOURCE_ARCHIVE_BYTES / (1024 * 1024))} MB budget (${result.bytes} bytes)`
    );
  }
  return result;
}

function parseArgs(argv) {
  const targetFlag = argv.find((a) => a.startsWith("--target="));
  const rawTarget = targetFlag ? targetFlag.slice("--target=".length).trim().toLowerCase() : "all";
  let targets;
  if (rawTarget === "all") {
    targets = [...VALID_TARGETS];
  } else if (VALID_TARGETS.includes(rawTarget)) {
    targets = [rawTarget];
  } else {
    throw new Error(`Invalid --target value "${rawTarget}". Expected chrome, firefox, or all.`);
  }

  const outDirFlag = argv.find((a) => a.startsWith("--out-dir="));
  const outDir = outDirFlag
    ? path.resolve(outDirFlag.slice("--out-dir=".length))
    : path.resolve(rootDir, "..", "release-artifacts");

  const versionFlag = argv.find((a) => a.startsWith("--version="));
  const manifest = readBaseManifest();
  const version = versionFlag
    ? versionFlag.slice("--version=".length).trim()
    : String(manifest.version || "0.0.0").trim();

  const skipBuild = argv.includes("--skip-build");
  const withSource = argv.includes("--with-source");
  const sourceOnly = argv.includes("--source-only");
  return { targets, outDir, version, skipBuild, withSource, sourceOnly };
}

function validateTargetDist(target, distDir) {
  const manifestPath = path.join(distDir, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`[package:${target}] Missing manifest.json in ${distDir}`);
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  if (target === "firefox") {
    if (!manifest.browser_specific_settings?.gecko?.id) {
      throw new Error("[package:firefox] Missing browser_specific_settings.gecko.id in manifest");
    }
    if (Array.isArray(manifest.permissions) && manifest.permissions.includes("offscreen")) {
      throw new Error("[package:firefox] Firefox manifest must not include offscreen permission");
    }
    if (fs.existsSync(path.join(distDir, "offscreen.html"))) {
      throw new Error("[package:firefox] Unexpected offscreen.html in Firefox build");
    }
  } else if (target === "chrome") {
    if (!manifest.background?.service_worker) {
      throw new Error("[package:chrome] Missing background.service_worker in Chrome manifest");
    }
  }
}

async function main() {
  const { targets, outDir, version, skipBuild, withSource, sourceOnly } = parseArgs(process.argv);

  if (!sourceOnly) {
    for (const target of targets) {
      if (!skipBuild) {
        await buildTarget(target, { devMode: false, watch: false });
      }
      const distDir = getDistDirForTarget(target);
      validateTargetDist(target, distDir);

      const ext = target === "firefox" ? "xpi" : "zip";
      const fileName = `sponsorskippernet-${target}-${version}.${ext}`;
      const outPath = path.join(outDir, fileName);

      const { bytes, fileCount } = createZipArchive(distDir, outPath);
      const sizeMb = (bytes / (1024 * 1024)).toFixed(2);
      console.log(
        `Packaged SponsorSkipperNet [${target}] (${fileCount} files, ${sizeMb} MB) -> ${outPath}`
      );

      if (bytes > MAX_ARCHIVE_BYTES) {
        throw new Error(
          `[package:${target}] Archive ${fileName} exceeds 60 MB budget (${bytes} bytes)`
        );
      }
    }
  }

  if (sourceOnly || (withSource && targets.includes("firefox"))) {
    const srcFileName = `sponsorskippernet-firefox-source-${version}.zip`;
    const srcOutPath = path.join(outDir, srcFileName);
    const { bytes, fileCount } = createFirefoxSourceArchive(rootDir, srcOutPath, version);
    const sizeMb = (bytes / (1024 * 1024)).toFixed(2);
    console.log(
      `Packaged SponsorSkipperNet [firefox-source] (${fileCount} files, ${sizeMb} MB) -> ${srcOutPath}`
    );
  }
}

const isEntryPoint =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isEntryPoint) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
