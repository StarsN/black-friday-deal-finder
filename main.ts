// Bargain Beacon hand-in (Node 22, standard library only).
//
// The site lives in app/ next to this file: plain static files, no build step,
// no network at run time. This program copies app/ and screenshots/ into the
// output directory and writes dossier.json with the vendored make.fun library,
// which is the summary the judge reads. vendor/makefun-frontend.ts must stay
// exactly as the kit shipped it: the scorer rebuilds the dossier with its own
// copy and compares the two byte for byte.
//
// The two runs the grader performs must write identical bytes. Nothing here
// reads the clock, the network or the environment beyond MAKEFUN_OUTPUT_DIR,
// so both runs produce the same output.
//
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// A one-line receipt on stdout so a local run shows what was handed in.
console.log(`Bargain Beacon handed in: ${out} (dossier.json written)`);
