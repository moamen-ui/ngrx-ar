// node finish-site.mjs <ngrx/platform checkout with a built site> <output folder>
// Writes the site for GitHub Pages: the built assets, one real HTML file for
// every page (rendered by the prerender server of the build), page titles,
// canonical addresses, 404.html and .nojekyll.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [platform, out] = process.argv.slice(2);
const SITE = 'https://moamen-ui.github.io/ngrx-ar/';
const TITLE = 'NgRx بالعربية';
const BASE = '/ngrx-ar';
const dist = path.join(platform, 'dist/projects/www');
const www = path.join(platform, 'projects/www/src/app');

if (fs.existsSync(out) && !fs.existsSync(path.join(out, '.nojekyll'))) {
  throw new Error(`${out} exists and is not a site built by this script`);
}
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.cpSync(path.join(dist, 'analog/public'), out, { recursive: true });

const guides = fs
  .readdirSync(path.join(www, 'pages/guide'), { recursive: true })
  .filter((file) => file.endsWith('.md'))
  .map((file) => `guide/${file.slice(0, -3)}`.replace(/\/index$/, ''));
const report = JSON.parse(
  fs.readFileSync(path.join(www, 'reference/api-report.min.json'), 'utf8')
);
const symbols = report.packageNames.flatMap((name) =>
  report.packages[name].symbolNames.map(
    (symbol) => `api/${name.replace('@ngrx/', '')}/${symbol}`
  )
);
const routes = ['', 'about', 'workshops', 'api', '404', ...guides, ...symbols];

const server = path.join(dist, '.nitro/prerender/index.mjs');
const { localFetch } = await import(pathToFileURL(server).href);

async function writePage(route) {
  const response = await localFetch(`${BASE}/${route}`);
  let html = await response.text();
  if (response.status !== 200 || !html.includes('<main')) {
    throw new Error(`/${route} was not rendered (${response.status})`);
  }
  if (route !== '404' && html.includes('<ngrx-not-found-page')) {
    throw new Error(`/${route} was rendered as the 404 page`);
  }
  const body = html.slice(html.indexOf('<main'));
  // The body of an API symbol page is filled in by the browser.
  const h1 = route.startsWith('api/')
    ? path.basename(route)
    : /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(body)?.[1];
  const text = h1?.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  const title = route && text ? `${text} • ${TITLE}` : TITLE;
  const address = `${SITE}${route && `${route}/`}`;
  html = html.replace(
    /<title>[^<]*<\/title>/,
    () => `<title>${title}</title>\n    <link rel="canonical" href="${address}" />`
  );
  fs.mkdirSync(path.join(out, route), { recursive: true });
  fs.writeFileSync(path.join(out, route, 'index.html'), html);
}

const queue = [...routes];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) await writePage(queue.shift());
  })
);

const notFound = fs
  .readFileSync(path.join(out, '404/index.html'), 'utf8')
  .replace(/\n    <link rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex" />');
fs.writeFileSync(path.join(out, '404.html'), notFound);
fs.rmSync(path.join(out, '404'), { recursive: true });
fs.rmSync(path.join(out, '_redirects'), { force: true });
fs.rmSync(path.join(out, '.gitkeep'), { force: true });
console.log(`${routes.length - 1} pages in ${out}`);
process.exit(0);
