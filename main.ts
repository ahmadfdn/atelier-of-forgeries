// Atelier of Forgeries - static dossierpackager & submission bundler (Node 22, stdlib only).
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const GATE_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyDirectoryClean(src: string, dst: string): void {
  if (existsSync(dst)) {
    rmSync(dst, { recursive: true, force: true });
  }
  mkdirSync(dst, { recursive: true });
  if (existsSync(src)) {
    cpSync(src, dst, { recursive: true });
  }
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  copyDirectoryClean(join(projectRoot, 'game'), join(outputDir, 'game'));
  copyDirectoryClean(join(projectRoot, 'screenshots'), join(outputDir, 'screenshots'));

  try {
    const dossierJson = buildDossier(outputDir, GATE_CAPS);
    writeFileSync(join(outputDir, 'dossier.json'), dossierJson);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`Atelier dossier build refused: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

main();
