import { build } from 'esbuild';
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ui = fileURLToPath(new URL('.', import.meta.url));
const root = path.dirname(ui);
const modules = path.join(ui, 'node_modules');
await build({ entryPoints: [path.join(ui, 'entry.js')], outfile: path.join(root, 'vendor/ui-components.js'), bundle: true, minify: true, format: 'iife', target: ['es2022'], legalComments: 'eof' });
await build({ entryPoints: [path.join(ui, 'theme.css')], outfile: path.join(root, 'vendor/ui-theme.css'), bundle: true, minify: true });
await mkdir(path.join(root, 'vendor/inter'), { recursive: true });
for (const name of ['inter-latin-ext-wght-normal.woff2', 'inter-latin-wght-normal.woff2']) {
  await copyFile(path.join(modules, '@fontsource-variable/inter/files', name), path.join(root, 'vendor/inter', name));
}
const fontCss = (await readFile(path.join(modules, '@fontsource-variable/inter/wght.css'), 'utf8'))
  .match(/\/\* inter-latin[^]*?(?=\/\*|$)/g).join('\n').replaceAll('./files/', './');
await writeFile(path.join(root, 'vendor/inter/inter.css'), fontCss);
for (const [source, target] of [
  ['@awesome.me/webawesome/LICENSE.md', 'vendor/WEB-AWESOME-LICENSE.txt'],
  ['@radix-ui/colors/LICENSE', 'vendor/RADIX-COLORS-LICENSE.txt'],
  ['@fontsource-variable/inter/LICENSE', 'vendor/inter/LICENSE.txt']
]) await copyFile(path.join(modules, source), path.join(root, target));
console.log('A felület helyi komponensei és betűkészletei elkészültek.');
