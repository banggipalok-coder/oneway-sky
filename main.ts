// ONEWAY SKY — entry program for the make.fun space exploration bounty.
//
// Copies the playable game (game/) and its screenshots (screenshots/) into
// the output directory named by MAKEFUN_OUTPUT_DIR (default: ./output),
// then writes dossier.json there with the vendored makefun-game library,
// byte for byte as the bounty scorer recomputes it.
//
// Run:  node main.ts            (Node 22+, no build step, no dependencies)

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(`ONEWAY SKY dossier written: ${join(outDir, 'dossier.json')} (${dossier.length} bytes)`);
