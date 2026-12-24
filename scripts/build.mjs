import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const read = path => readFileSync(path, 'utf8');
const output = read('src/index.template.html').replace(
  /\{\{(file|base64):([\w./-]+)\}\}/g,
  (_, kind, path) => kind === 'file' ? read(path) : readFileSync(path).toString('base64')
);
// The app module uses top-level await. Parse without running browser code.
const script = output.match(/<script type="module">([\s\S]*?)<\/script>/)[1];
new Script('(async () => {\n' + script + '\n})');
if (process.argv.includes('--check')) {
  if (read('index.html') !== output) throw Error('Rebuild index.html with npm run build');
  console.log('index.html matches source');
} else {
  writeFileSync('index.html', output);
  console.log('Built standalone index.html');
}
