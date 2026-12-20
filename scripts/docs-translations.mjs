#!/usr/bin/env node

/**
 * Checks every translated doc (src/content/docs/<locale>/<slug>.md) against its English original
 * and, with --write, gives each translated heading the English heading's id as a trailing
 * `{#id}`, so `/docs/<slug>#<id>` lands on the same section in every language.
 *
 *   node scripts/docs-translations.mjs           # check only; exits 1 on any problem
 *   node scripts/docs-translations.mjs --write   # add or refresh the {#id}s, then check
 *
 * A translation must keep the English structure: the same headings at the same levels in the same
 * order (the ids are matched by position), the same image, video and link targets, the same
 * release tokens ({{version}} ...), the same number of code blocks and table rows. Run it after
 * adding or changing a translation, and after changing an English heading.
 *
 * Heading ids come from src/lib/headingIds.ts, the code the site itself uses (Node runs the .ts
 * directly), so the script and the pages cannot disagree on an id.
 */
import fs from 'node:fs';
import path from 'node:path';

import { createHeadingIds, splitHeadingId, stripMarkdown } from '../src/lib/headingIds.ts';

const DOCS = path.join(process.cwd(), 'src/content/docs');
const write = process.argv.includes('--write');

function parse(raw) {
  const lines = raw.split(/\r?\n/);
  const headings = [];
  const targets = [];
  const tokens = [];
  let fences = 0;
  let tableRows = 0;
  let fence = null;
  lines.forEach((line, index) => {
    const marker = line.trim().match(/^(```|~~~)/)?.[1];
    if (marker && (fence === null || fence === marker)) {
      if (fence === null) fences += 1;
      fence = fence === null ? marker : null;
      return;
    }
    tokens.push(...(line.match(/\{\{\w+\}\}/g) ?? []));
    if (fence !== null) return;
    const heading = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (heading) headings.push({ index, level: heading[1].length, text: heading[2] });
    for (const match of line.matchAll(/\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) targets.push(match[1]);
    if (/^\s*\|/.test(line)) tableRows += 1;
  });
  return { lines, headings, targets, tokens, fences, tableRows };
}

const sorted = (list) => [...list].sort().join('\n');

let problems = 0;
const report = (file, message) => {
  problems += 1;
  console.error(`${file}: ${message}`);
};

const locales = fs
  .readdirSync(DOCS, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

for (const locale of locales) {
  for (const name of fs.readdirSync(path.join(DOCS, locale)).filter((n) => n.endsWith('.md'))) {
    const file = `${locale}/${name}`;
    const englishPath = path.join(DOCS, name);
    if (!fs.existsSync(englishPath)) {
      report(file, 'no English original');
      continue;
    }
    const english = parse(fs.readFileSync(englishPath, 'utf8'));
    const translatedPath = path.join(DOCS, locale, name);
    const raw = fs.readFileSync(translatedPath, 'utf8');
    const translated = parse(raw);

    const levels = (doc) => doc.headings.map((h) => h.level).join(',');
    if (levels(english) !== levels(translated)) {
      report(
        file,
        `headings differ: English has ${english.headings.length} (${levels(english)}), ` +
          `this has ${translated.headings.length} (${levels(translated)})`
      );
    } else {
      const nextId = createHeadingIds();
      const ids = english.headings.map((h) => nextId(stripMarkdown(h.text)));
      let changed = false;
      translated.headings.forEach((heading, i) => {
        const current = splitHeadingId(heading.text);
        if (current.id === ids[i]) return;
        if (!write) {
          report(file, `heading "${current.text}" needs {#${ids[i]}} (run with --write)`);
          return;
        }
        const line = translated.lines[heading.index];
        translated.lines[heading.index] =
          `${line.slice(0, line.indexOf(heading.text))}${current.text.trimEnd()} {#${ids[i]}}`;
        changed = true;
      });
      if (changed) {
        const eol = raw.includes('\r\n') ? '\r\n' : '\n';
        fs.writeFileSync(translatedPath, translated.lines.join(eol));
        console.log(`${file}: heading ids written`);
      }
    }

    if (sorted(english.targets) !== sorted(translated.targets)) {
      const missing = english.targets.filter((t) => !translated.targets.includes(t));
      const extra = translated.targets.filter((t) => !english.targets.includes(t));
      report(file, `link/media targets differ. missing: [${missing}] extra: [${extra}]`);
    }
    if (sorted(english.tokens) !== sorted(translated.tokens)) {
      report(file, `release tokens differ: [${english.tokens}] vs [${translated.tokens}]`);
    }
    if (english.fences !== translated.fences) {
      report(file, `code blocks: English ${english.fences}, this ${translated.fences}`);
    }
    if (english.tableRows !== translated.tableRows) {
      report(file, `table rows: English ${english.tableRows}, this ${translated.tableRows}`);
    }
  }
}

if (problems > 0) {
  console.error(`\n${problems} problem(s).`);
  process.exitCode = 1;
} else {
  console.log(`Translations OK (${locales.length} locale(s)).`);
}
