/**
 * Twin Lantern Bay — make.fun Entry Packager & Dossier Builder (Node 22 stdlib only).
 *
 * Twin Lantern Bay is an offline, zero-dependency HTML5 Canvas spot-the-difference game
 * featuring five hand-drawn-in-code coastal and seasonal twin scenes (Harbor Dawn,
 * Lantern Night Market, Snowpine Camp, Coral Reef, and Autumn Orchard) plus synthesized
 * Web Audio chimes.
 *
 * This script packages the static game bundle (`game/`) and deterministic shot renders
 * (`screenshots/`) into `MAKEFUN_OUTPUT_DIR` (or `/output` by default) in deterministic
 * UTF-16 code-unit path order, then invokes `vendor/makefun-game.ts#buildDossier` with
 * the bounty's gate caps to emit byte-exact canonical `dossier.json`. If any cap or input
 * invariant fails, it prints a structured `DossierError` refusal report and exits non-zero.
 */

import {
  copyFileSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

/**
 * Bounty gate limits enforced when packaging Twin Lantern Bay for make.fun:
 * - text_max_bytes: 160 KiB cap for the Markdown Game summary and source listing
 * - screenshots: up to 4 PNG/JPEG renders (1-cover.jpg .. 4-victory.jpg), <= 256 KiB each
 * - game_max_files: 993 entries (files + dirs) so game/ + screenshots/ + dossier.json <= 1000
 * - game_max_bytes: 48 MiB total across game/
 * - game_path_max_bytes: 1000 UTF-8 bytes per path under game/
 */
const TWIN_LANTERN_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

interface CopySummary {
  files: number;
  directories: number;
  bytes: number;
  names: string[];
}

/** Deterministic code-unit ordering matching vendor/makefun-game.ts across all platforms. */
const byCodeUnit = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

/** Resolve the Twin Lantern Bay output target from MAKEFUN_OUTPUT_DIR or default to /output. */
function resolveOutputDir(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return raw && raw.length > 0 ? resolve(raw) : '/output';
}

/** Safe lstat helper returning null when a path does not exist. */
function statOrNull(targetPath: string) {
  try {
    return lstatSync(targetPath);
  } catch {
    return null;
  }
}

/**
 * Copy Twin Lantern Bay's static `game/` tree deterministically sorted by code-unit order.
 * Symbolic links and special files are refused immediately without following them.
 */
function copyGameTreeSorted(srcGameDir: string, dstGameDir: string): CopySummary {
  const summary: CopySummary = { files: 0, directories: 0, bytes: 0, names: [] };
  const srcStat = statOrNull(srcGameDir);
  if (!srcStat || !srcStat.isDirectory()) {
    // Leave dstGameDir absent so buildDossier emits its canonical refusal error.
    return summary;
  }

  const samePath = resolve(srcGameDir) === resolve(dstGameDir);
  if (!samePath) {
    rmSync(dstGameDir, { recursive: true, force: true });
    mkdirSync(dstGameDir, { recursive: true });
  }

  const walk = (relDir: string): void => {
    const absSrc = relDir === '' ? srcGameDir : join(srcGameDir, relDir);
    const entries = readdirSync(absSrc, { withFileTypes: true }).sort((a, b) =>
      byCodeUnit(a.name, b.name),
    );

    for (const entry of entries) {
      const relPath = relDir === '' ? entry.name : `${relDir}/${entry.name}`;
      const srcPath = join(srcGameDir, relPath);
      const dstPath = join(dstGameDir, relPath);
      const st = lstatSync(srcPath);

      if (st.isDirectory()) {
        summary.directories += 1;
        if (!samePath) {
          mkdirSync(dstPath, { recursive: true });
        }
        walk(relPath);
      } else if (st.isFile()) {
        summary.files += 1;
        summary.bytes += st.size;
        summary.names.push(relPath);
        if (!samePath) {
          copyFileSync(srcPath, dstPath);
        }
      } else {
        throw new DossierError(
          `game/${relPath}: a symbolic link or special file (game/ holds plain files and directories only)`,
        );
      }
    }
  };

  walk('');
  return summary;
}

/**
 * Copy Twin Lantern Bay's rendered `screenshots/` (cover, market, levels, victory)
 * in deterministic code-unit filename order, skipping hidden dotfiles.
 */
function copyScreenshotsSorted(srcShotsDir: string, dstShotsDir: string): CopySummary {
  const summary: CopySummary = { files: 0, directories: 0, bytes: 0, names: [] };
  const srcStat = statOrNull(srcShotsDir);
  if (!srcStat || !srcStat.isDirectory()) {
    return summary;
  }

  const samePath = resolve(srcShotsDir) === resolve(dstShotsDir);
  if (!samePath) {
    rmSync(dstShotsDir, { recursive: true, force: true });
    mkdirSync(dstShotsDir, { recursive: true });
  }

  const entries = readdirSync(srcShotsDir, { withFileTypes: true }).sort((a, b) =>
    byCodeUnit(a.name, b.name),
  );

  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const srcPath = join(srcShotsDir, entry.name);
    const dstPath = join(dstShotsDir, entry.name);
    const st = lstatSync(srcPath);
    if (!st.isFile()) continue;

    summary.files += 1;
    summary.bytes += st.size;
    summary.names.push(entry.name);
    if (!samePath) {
      copyFileSync(srcPath, dstPath);
    }
  }

  return summary;
}

/** Render a clear refusal report when vendor/makefun-game.ts rejects the entry. */
function formatRefusalReport(err: DossierError, outputDir: string, caps: DossierCaps): string {
  const lines = [
    '=== Twin Lantern Bay — Dossier Refusal Report ===',
    `Status: REFUSED (${err.name})`,
    `Output: ${outputDir}`,
    `Limit:  ${err.limit ?? 'none (input validation failure)'}`,
    `Reason: ${err.message}`,
    'Active Caps:',
    `  - text_max_bytes:      ${caps.text_max_bytes}`,
    `  - screenshots.max:     ${caps.screenshots?.max ?? 'default'}`,
    `  - screenshots.max_bytes: ${caps.screenshots?.max_bytes ?? 'default'}`,
    `  - game_max_files:      ${caps.game_max_files ?? 'unlimited'}`,
    `  - game_max_bytes:      ${caps.game_max_bytes ?? 'unlimited'}`,
    `  - game_path_max_bytes: ${caps.game_path_max_bytes ?? 'default'}`,
    '=================================================',
  ];
  return `${lines.join('\n')}\n`;
}

function main(): void {
  const repoRoot = dirname(fileURLToPath(import.meta.url));
  const outputDir = resolveOutputDir();
  const srcGameDir = join(repoRoot, 'game');
  const srcShotsDir = join(repoRoot, 'screenshots');
  const dstGameDir = join(outputDir, 'game');
  const dstShotsDir = join(outputDir, 'screenshots');
  const dossierPath = join(outputDir, 'dossier.json');

  mkdirSync(outputDir, { recursive: true });
  // Clear any prior dossier before packaging so a refused run never leaves stale output.
  rmSync(dossierPath, { force: true });

  try {
    const gameCopy = copyGameTreeSorted(srcGameDir, dstGameDir);
    const shotCopy = copyScreenshotsSorted(srcShotsDir, dstShotsDir);

    // Build Twin Lantern Bay's canonical makefun/dossier/v1 envelope from the staged output tree.
    const dossierBytes = buildDossier(outputDir, TWIN_LANTERN_CAPS);
    writeFileSync(dossierPath, dossierBytes);

    const shotList = shotCopy.names.length > 0 ? shotCopy.names.join(', ') : '(none)';
    process.stdout.write(
      [
        'Twin Lantern Bay — Package Ready',
        `Output:      ${outputDir}`,
        `Game tree:   ${gameCopy.files} files, ${gameCopy.directories} dirs (${gameCopy.bytes} bytes)`,
        `Screenshots: ${shotCopy.files} files (${shotCopy.bytes} bytes) [${shotList}]`,
        `Dossier:     ${dossierPath} (${dossierBytes.byteLength} bytes)`,
      ].join('\n') + '\n',
    );
  } catch (err: unknown) {
    if (err instanceof DossierError) {
      process.stderr.write(formatRefusalReport(err, outputDir, TWIN_LANTERN_CAPS));
      process.exitCode = 1;
      return;
    }
    const detail = err instanceof Error ? err.stack || err.message : String(err);
    process.stderr.write(`Twin Lantern Bay — Unexpected packaging error:\n${detail}\n`);
    process.exitCode = 1;
  }
}

main();
