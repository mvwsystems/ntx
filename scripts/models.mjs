import { readFileSync, writeFileSync, existsSync, linkSync, unlinkSync } from 'node:fs';
import { createHash, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

process.chdir(fileURLToPath(new URL('../models/', import.meta.url)));
const manifest = JSON.parse(readFileSync('manifest.json', 'utf8'));
const digest = data => createHash('sha256').update(data).digest('hex');

for (const [name, model] of Object.entries(manifest)) {
  const pieces = Array.from({length: model.parts}, (_, index) =>
    readFileSync('parts/' + name + '.' + String(index).padStart(2, '0')));
  const data = Buffer.concat(pieces);
  assert.equal(data.length, model.bytes, name + ' file size');
  assert.equal(digest(data), model.sha256, name + ' integrity');
  assert.equal(data.toString('ascii', 0, 4), 'glTF');
  assert.equal(data.readUInt32LE(4), 2);
  assert.equal(data.readUInt32LE(8), data.length);
  const end = 20 + data.readUInt32LE(12);
  const scene = JSON.parse(data.toString('utf8', 20, end));
  assert.equal(scene.meshes.length, model.meshes);
  assert.equal(scene.nodes.length, model.nodes);
  assert.equal(end + 8 + data.readUInt32LE(end), data.length);
  assert.deepEqual(scene.extensionsRequired || [], model.requiredExtensions);
  if (existsSync(name)) {
    assert.equal(digest(readFileSync(name)), model.sha256,
      'Existing model differs. Move your edited file before restoring ' + name);
  } else if (!process.argv.includes('--check')) {
    const tmp = '.' + randomUUID() + '.tmp';
    writeFileSync(tmp, data, {flag:'wx'});
    try {
      linkSync(tmp, name);
    } finally {
      unlinkSync(tmp);
    }
  }
  console.log('Verified', name, data.length, 'bytes,', scene.meshes.length, 'mesh(es)');
}
