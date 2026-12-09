import { readFile, writeFile } from 'node:fs/promises';

const dir = new URL('../.demo-build/', import.meta.url);
let html = await readFile(new URL('index.html', dir), 'utf8');
const script = html.match(/<script[^>]*type="module"[^>]*src="([^"]+)"[^>]*><\/script>/);
const stylesheet = html.match(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if (!script || !stylesheet) throw new Error('Missing compiled script or stylesheet');
const [js, css] = await Promise.all([script, stylesheet].map((match) => readFile(new URL(match[1], dir), 'utf8')));
const favicon = html.match(/<link[^>]*rel="icon"[^>]*href="([^"]+)"[^>]*>/);
if (favicon) {
  const bytes = await readFile(new URL(favicon[1], dir));
  html = html.replace(favicon[0], favicon[0].replace(favicon[1], `data:image/webp;base64,${bytes.toString('base64')}`));
}
html = html.replace(script[0], '').replace(stylesheet[0], () => `<style>${css}</style>`);
html = html.replace('</body>', () => `<script type="module">${js.replace(/<\/script/gi, '<\/script')}</script>\n</body>`);
await writeFile(new URL('../nexis4-react-native-demo.html', import.meta.url), html);
console.log('Wrote nexis4-react-native-demo.html');
