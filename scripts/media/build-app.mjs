// Builds the desktop app from ../client-app into <work>/app, pointed at the sample backend.
// usage: MEDIA_WORK=<dir> node scripts/media/build-app.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const client = process.env.CLIENT_APP ?? path.resolve(here, '../../../client-app');
const app = path.join(process.env.MEDIA_WORK, 'app');
fs.mkdirSync(app, { recursive: true });
const run = (args) =>
  execFileSync('pnpm', ['exec', ...args], { cwd: client, stdio: 'inherit', shell: true });
run(['tsc', '-p', 'tsconfig.electron.json', '--outDir', app + '/electron-dist']);
run(['vite', 'build', '--outDir', app + '/dist', '--emptyOutDir']);
if (!fs.existsSync(app + '/node_modules'))
  fs.symlinkSync(client + '/node_modules', app + '/node_modules', 'junction');
fs.writeFileSync(
  app + '/package.json',
  JSON.stringify({
    name: 'studio',
    type: 'module',
    main: 'main.mjs',
    version: JSON.parse(fs.readFileSync(client + '/package.json', 'utf8')).version,
  })
);
// Electron resolves the app folder from its entry, so the entry lives there and loads the studio.
fs.writeFileSync(app + '/main.mjs', `await import(process.env.STUDIO);\n`);

const port = 'process.env.BACKEND_PORT ?? 18999';
const domain = app + '/electron-dist/domain.js';
fs.writeFileSync(
  domain,
  fs
    .readFileSync(domain, 'utf8')
    .replace(
      /export const BACKEND_URL = .*/,
      `export const BACKEND_URL = 'http://localhost:' + (${port});`
    )
);
let patched = 0;
for (const f of fs.readdirSync(app + '/dist/assets').filter((f) => f.endsWith('.js'))) {
  const file = app + '/dist/assets/' + f;
  const before = fs.readFileSync(file, 'utf8');
  const after = before.replace(/`https:\/\/api\.\$\{\w+\}`/, '"http://localhost:18999"');
  if (after !== before) {
    fs.writeFileSync(file, after);
    patched++;
  }
}
if (!patched) throw new Error('the renderer still points at the real service');
console.log('built', app);
