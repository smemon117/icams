// Renders the page to static HTML (content visible without JS), then copies
// the build to the repository root that GitHub Pages serves.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, 'dist');
const {render} = await import(pathToFileURL(path.join(here, 'dist-ssr', 'entry-server.js')).href);
function pathToFileURL(p) { return new URL('file:///' + p.replace(/\\/g, '/')); }

const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
fs.writeFileSync(path.join(dist, 'index.html'), tpl.replace('<!--app-->', render()));

if (process.argv.includes('--publish')) {
  const root = path.resolve(here, '..');
  fs.rmSync(path.join(root, 'assets'), {recursive: true, force: true});
  fs.cpSync(path.join(dist, 'assets'), path.join(root, 'assets'), {recursive: true});
  for (const f of ['index.html', 'favicon.svg']) fs.copyFileSync(path.join(dist, f), path.join(root, f));
  console.log('published dist to', root);
}
console.log('prerendered', path.join(dist, 'index.html'));
