// Neon Diner: After Hours — hand-in program (Node 22, standard library only).
//
// The game is the static site in game/ (one self-contained index.html: a
// 1950s diner escape room, no network, keyboard + mouse). This program
// copies game/ and screenshots/ beside this file into the output directory
// (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json there with buildDossier from the vendored make.fun library,
// unchanged. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play by opening game/index.html in a desktop browser, or serve game/
// with any static file server.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: at most 4 screenshots of 256 KiB each, game/ within
// 993 entries / 48 MiB / 1000-byte paths, dossier text capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`Neon Diner: After Hours handed in to ${out} (game/, screenshots/, dossier.json)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  console.error('Check screenshots/ holds 3-4 PNG/JPEG files of at most 256 KiB each,');
  console.error('long side at most 1280px and short side at least 480px, then run again.');
  process.exitCode = 1;
}
