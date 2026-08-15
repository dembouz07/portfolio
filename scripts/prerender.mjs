import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = path.join(projectRoot, 'dist');
const templatePath = path.join(outputDirectory, 'index.html');
const serverEntryPath = path.join(outputDirectory, 'server', 'entry-server.js');

const [{ render }, template] = await Promise.all([
  import(pathToFileURL(serverEntryPath).href),
  readFile(templatePath, 'utf8'),
]);

const appHtml = render();
const rootPlaceholder = '<div id="root"></div>';

if (!template.includes(rootPlaceholder)) {
  throw new Error(`Prerender failed: ${rootPlaceholder} was not found in dist/index.html.`);
}

await writeFile(
  templatePath,
  template.replace(rootPlaceholder, `<div id="root">${appHtml}</div>`),
  'utf8',
);
await rm(path.join(outputDirectory, 'server'), { recursive: true, force: true });

console.log('Prerendered the portfolio homepage into dist/index.html.');
