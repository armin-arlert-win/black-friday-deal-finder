// Bargain Beacon — the hand-in program for black-friday-deal-finder-01.
// Node 22, standard library only. It takes this repository's app/ (the static
// deal-finder site) and screenshots/ (renders of the site) and hands them in:
// it copies both into the output directory and writes dossier.json there with
// the vendored make.fun library, which is the summary the judge reads.
// Run it outside the grader with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs it twice; both runs must write the same bytes, so nothing
// here depends on the clock, on randomness, or on the network.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The site itself: plain static files under app/. Refuse to hand in a repo
// with no index.html rather than writing an empty dossier.
const indexHtml = join(repoRoot, "app", "index.html");
if (!existsSync(indexHtml)) {
  throw new Error("app/index.html is missing — nothing to hand in");
}
mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });

// The screenshots: 3 or 4 renders of the site, the first by name the cover.
const shotsDir = join(outDir, "screenshots");
mkdirSync(shotsDir, { recursive: true });
const shotsSrc = join(repoRoot, "screenshots");
if (existsSync(shotsSrc)) {
  cpSync(shotsSrc, shotsDir, { recursive: true });
}

// The dossier: the judge's view of the site. These caps are the scorer's own
// (see the kit's RULES.txt): at most 4 screenshots of 256 KiB, at most 993
// files and 16 MiB in app/, and the dossier text capped at 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
