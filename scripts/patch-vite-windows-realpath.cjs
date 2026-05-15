const fs = require('node:fs');
const path = require('node:path');

const chunksDir = path.join(__dirname, '..', 'node_modules', 'vite', 'dist', 'node', 'chunks');

if (!fs.existsSync(chunksDir)) {
  process.exit(0);
}

const marker = 'exec("net use", (error, stdout) => {';
const patch = `safeRealpathSync = fs__default.realpathSync.native;
  return;
  ${marker}`;

for (const file of fs.readdirSync(chunksDir)) {
  if (!file.endsWith('.js')) continue;

  const fullPath = path.join(chunksDir, file);
  const source = fs.readFileSync(fullPath, 'utf8');

  if (!source.includes(marker) || source.includes(patch)) continue;

  fs.writeFileSync(fullPath, source.replace(marker, patch));
  console.log(`Patched Vite Windows realpath helper in ${file}`);
}
