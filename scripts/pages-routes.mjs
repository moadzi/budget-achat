import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const output = 'dist/budget-achat/browser';

// Pages serves files directly. Each Angular route needs an entry point on refresh.
for (const route of ['capacity', 'simulate']) {
  const directory = join(output, route);
  await mkdir(directory, { recursive: true });
  await copyFile(join(output, 'index.html'), join(directory, 'index.html'));
}
