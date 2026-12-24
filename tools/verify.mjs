#!/usr/bin/env node
// Checks every file against files.csv and reads every scene. Needs Node.js only.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const commands = ['house', 'heightfield', 'triangles', 'group', 'box', 'cylinder', 'wall', 'extrude', 'hip_roof', 'pattern', 'panel', 'post', 'surface', 'dome'];
const errors = [];

const listed = fs.readFileSync(path.join(root, 'files.csv'), 'utf8').trim().split('\n').slice(1).map(line => line.split(','));
for (const [file, bytes, sha256] of listed) {
  const full = path.join(root, file);
  if (!fs.existsSync(full)) { errors.push(`${file}: missing`); continue; }
  const data = fs.readFileSync(full);
  if (data.length !== +bytes) errors.push(`${file}: ${data.length} bytes, expected ${bytes}`);
  if (crypto.createHash('sha256').update(data).digest('hex') !== sha256) errors.push(`${file}: SHA-256 differs`);
}

let scenes = 0, calls = 0, notes = 0;
const status = {};
const part = () => new Proxy({}, { get: (_, key) => (...args) => { if (key === 'annotate') { notes++; status[args[0].status] = (status[args[0].status] ?? 0) + 1; } return part(); } });
const api = Object.fromEntries(commands.map(name => [name, () => { calls++; return part(); }]));
for (const { path: folder } of JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8')).stations) {
  const station = JSON.parse(fs.readFileSync(path.join(root, folder, 'station.json'), 'utf8')), platforms = new Set(station.platforms.map(p => p.id));
  for (const scene of station.scenes) {
    if (!platforms.has(scene.placed_by)) errors.push(`${station.id}/${scene.id}: unknown platform ${scene.placed_by}`);
    const text = fs.readFileSync(path.join(root, folder, scene.file), 'utf8');
    try { (await import('data:text/javascript;base64,' + Buffer.from(text).toString('base64'))).default(api); scenes++; }
    catch (error) { errors.push(`${station.id}/${scene.id}: ${error.message}`); }
  }
}
console.log(`${listed.length} files, ${scenes} scenes, ${calls} calls, ${notes} annotations ${JSON.stringify(status)}, ${errors.length} errors`);
errors.forEach(error => console.log(error));
process.exitCode = errors.length ? 1 : 0;
