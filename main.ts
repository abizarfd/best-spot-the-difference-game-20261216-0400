// The Starlight Funicular of Mount Vesper — hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (index.html plus plain classic scripts in
// game/src/, no build step, no library, no network request). This program copies game/ and
// screenshots/ from beside itself into /output — or into MAKEFUN_OUTPUT_DIR when that stands
// in for /output outside the grader — and writes /output/dossier.json with buildDossier from
// the kit's vendored library, which must stay byte-for-byte unchanged.
//
// Run it locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game by serving game/ with any static file server and opening index.html.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer enforces; only text_max_bytes shapes the dossier bytes, the rest make
// buildDossier refuse an entry the scorer would refuse anyway, here where the refusal is
// visible instead of inside the grader.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTreeIntoOutput(name: string): void {
  const from = join(repoRoot, name);
  if (!existsSync(from)) throw new Error(`main.ts: ${name}/ is missing beside main.ts`);
  cpSync(from, join(outputDir, name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTreeIntoOutput('game');
copyTreeIntoOutput('screenshots');

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
  console.log(`handed in: game/ + screenshots/ + dossier.json -> ${outputDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
