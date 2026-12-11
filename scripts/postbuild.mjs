import { mkdirSync, copyFileSync } from 'node:fs';

for (const route of ['resume', 'contact', 'projects']) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${route}/index.html`);
}
