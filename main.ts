// The Cartographer's Lantern — entry program (Node 22, standard library only).
//
// The game itself is the static site under game/ (a single self-contained
// index.html: canvas maze, lantern fog-of-war, a chart that fills as you
// explore, timed and counted runs, three difficulties, endless levels).
// This program hands the entry in: it copies game/ and screenshots/ next to
// this file into the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the
// vendored make.fun library, under the scorer's caps.
//
// Play it locally by opening game/index.html in a desktop browser — it needs
// no server and makes no network requests. Screenshot staging lives behind
// ?shot=start|play|map|win&seed=<n> in the page itself.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer enforces: at most 4 screenshots of 256 KiB each, a
// bounded game/ tree, and a dossier text budget.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`${name}/ is missing beside main.ts`);
  cpSync(src, join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = readdirSync(join(out, 'screenshots')).sort();
  const gameFiles = readdirSync(join(out, 'game'), { recursive: true })
    .filter((p) => statSync(join(out, 'game', String(p))).isFile());
  console.log(`game files: ${gameFiles.join(', ')}`);
  console.log(`dossier.json written (${dossier.length} bytes)`);
  console.log(`screenshots: ${shots.join(', ')}`);
  for (const name of shots) {
    const bytes = statSync(join(out, 'screenshots', name)).size;
    console.log(`  ${name}: ${bytes} bytes`);
  }
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`buildDossier refused this entry: ${err.message}`);
    console.error('Check the caps: <=4 screenshots, each <=256 KiB, game/index.html present.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
