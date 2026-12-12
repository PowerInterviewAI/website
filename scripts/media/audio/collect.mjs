// Lists every line the named chapters speak, for speak.mjs. usage: collect.mjs <out.json> <chapter.mjs...>
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

import { line, linesOf } from '../studio/clips.mjs';

const [out, ...files] = process.argv.slice(2);
const all = new Map();
for (const f of files) {
  const film = await import(pathToFileURL(f).href);
  const spoken = film.default
    ? linesOf(film.default)
    : film.lines.map((l) => line(l.say, l.who ?? 'narrator'));
  for (const l of spoken) all.set(l.id, l);
}
fs.writeFileSync(out, JSON.stringify([...all.values()], null, 1));
console.log(
  all.size,
  'lines,',
  [...all.values()].reduce((n, l) => n + l.text.length, 0),
  'characters'
);
