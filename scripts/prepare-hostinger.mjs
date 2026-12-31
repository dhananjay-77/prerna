import { copyFile, readdir, rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { basename, dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const exportDirectory = resolve(root, 'out');
const deployDirectory = resolve(root, 'dist');

await rm(deployDirectory, { recursive: true, force: true });
await rename(exportDirectory, deployDirectory);

async function addClientNavigationAliases(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      await addClientNavigationAliases(entryPath);
      continue;
    }

    if (entry.name === '__PAGE__.txt') {
      const segmentParts = [];
      let payloadDirectory = dirname(entryPath);
      while (payloadDirectory !== deployDirectory) {
        const segmentName = basename(payloadDirectory);
        segmentParts.unshift(segmentName);
        if (segmentName.startsWith('__next.')) {
          const aliasPath = resolve(dirname(payloadDirectory), `${segmentParts.join('.')}.__PAGE__.txt`);
          await copyFile(entryPath, aliasPath);
          break;
        }
        payloadDirectory = dirname(payloadDirectory);
      }
    }
  }
}

await addClientNavigationAliases(deployDirectory);
console.log('Hostinger static files are ready in dist/.');
