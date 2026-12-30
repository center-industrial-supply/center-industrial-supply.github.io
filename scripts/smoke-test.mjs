#!/usr/bin/env node
/**
 * Lightweight smoke test for the Astro production build in dist/.
 * No extra dependencies: Node fs + a small href/src scanner.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");

const REQUIRED_PATHS = [
  { label: "/", file: "index.html" },
  { label: "/about-us/", file: "about-us/index.html" },
  { label: "/contact-us/", file: "contact-us/index.html" },
  { label: "/support/", file: "support/index.html" },
  { label: "/products/", file: "products/index.html" },
  { label: "404.html", file: "404.html" },
];

const ATTR_RE = /\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

async function isFile(filePath) {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

function isExternalOrIgnored(raw) {
  const value = raw.trim();
  if (!value || value.startsWith("#")) return true;
  if (value.startsWith("//")) return true;
  return /^[a-z][a-z0-9+.-]*:/i.test(value);
}

function stripQueryAndHash(raw) {
  return raw.trim().split("#")[0].split("?")[0];
}

function decodePath(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function isInsideDist(candidate) {
  const relative = path.relative(DIST, candidate);
  return relative === "" || (!relative.startsWith("..") && !path.isAbsolute(relative));
}

async function resolvesInDist(fromFile, raw) {
  const stripped = stripQueryAndHash(raw);
  if (!stripped) return true;

  const decoded = decodePath(stripped);
  const absolute = decoded.startsWith("/")
    ? path.join(DIST, decoded)
    : path.resolve(path.dirname(fromFile), decoded);

  if (!isInsideDist(absolute)) return false;

  const candidates = [absolute];
  if (decoded.endsWith("/") || path.extname(decoded) === "") {
    candidates.push(path.join(absolute, "index.html"));
    candidates.push(`${absolute}.html`);
  }

  for (const candidate of candidates) {
    if (isInsideDist(candidate) && (await isFile(candidate))) {
      return true;
    }
  }
  return false;
}

async function isLegacyPublicHtml(distFile) {
  const relative = path.relative(DIST, distFile);
  return exists(path.join(PUBLIC, relative));
}

async function main() {
  const failures = [];

  if (!(await exists(DIST))) {
    console.error("Smoke test failed: dist/ is missing. Run npm run build first.");
    process.exit(1);
  }

  for (const required of REQUIRED_PATHS) {
    const filePath = path.join(DIST, required.file);
    if (!(await isFile(filePath))) {
      failures.push(`Missing required output for ${required.label}: dist/${required.file}`);
    }
  }

  const htmlFiles = (await walk(DIST)).filter((file) => file.endsWith(".html"));
  let checkedRefs = 0;
  let scannedPages = 0;
  let skippedLegacy = 0;

  for (const file of htmlFiles) {
    if (await isLegacyPublicHtml(file)) {
      skippedLegacy += 1;
      continue;
    }

    scannedPages += 1;
    const html = await readFile(file, "utf8");
    const relativeFile = path.relative(DIST, file);
    ATTR_RE.lastIndex = 0;
    let match;
    while ((match = ATTR_RE.exec(html))) {
      const raw = match[1] ?? match[2] ?? match[3] ?? "";
      if (isExternalOrIgnored(raw)) continue;
      checkedRefs += 1;
      if (!(await resolvesInDist(file, raw))) {
        failures.push(`${relativeFile}: broken internal ${raw}`);
      }
    }
  }

  if (failures.length > 0) {
    console.error(`Smoke test failed with ${failures.length} problem(s):`);
    for (const failure of failures) {
      console.error(`  - ${failure}`);
    }
    process.exit(1);
  }

  console.log(
    `Smoke test passed: ${REQUIRED_PATHS.length} required pages present, ` +
      `${scannedPages} HTML pages scanned, ${checkedRefs} internal href/src values resolved` +
      (skippedLegacy ? `, ${skippedLegacy} legacy public HTML files skipped` : "") +
      ".",
  );
}

await main();
