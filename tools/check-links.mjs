// node check-links.mjs <crawl.json> <site folder>
// Every internal link of the crawled pages must lead to a page and a heading.
import fs from 'node:fs';
import path from 'node:path';

const [crawlFile, site] = process.argv.slice(2);
const crawl = JSON.parse(fs.readFileSync(crawlFile, 'utf8'));
const problems = new Map();
let checked = 0;
const note = (problem, page) =>
  problems.set(problem, [...(problems.get(problem) ?? []), page || '/']);

for (const [page, data] of Object.entries(crawl)) {
  if (data.fail) note(`page failed: ${data.fail}`, page);
  for (const error of data.errs ?? []) note(`console: ${error}`, page);
  for (const [src, ok] of data.imgs ?? []) if (!ok) note(`image ${src}`, page);
  if (data.over > 0) note(`page is ${data.over}px too wide`, page);
  for (const [href, full] of data.links ?? []) {
    const url = new URL(full);
    if (!['127.0.0.1', 'localhost'].includes(url.hostname)) continue;
    checked += 1;
    if (!url.pathname.startsWith('/ngrx-ar/')) {
      note(`link leaves the site: ${href}`, page);
      continue;
    }
    const target = url.pathname.slice('/ngrx-ar/'.length).replace(/\/$/, '');
    const file = path.join(site, decodeURIComponent(target));
    if (!fs.existsSync(path.join(file, 'index.html')) && !fs.existsSync(file)) {
      note(`no page: ${href}`, page);
    } else if (url.hash && crawl[target]) {
      const id = decodeURIComponent(url.hash.slice(1));
      if (!crawl[target].all.includes(id)) note(`no heading: ${target}#${id}`, page);
    }
  }
}
if (!checked) note('no internal link was checked', '');
for (const [problem, pages] of problems) {
  console.log(`${problem}  <- ${[...new Set(pages)].slice(0, 4).join(', ')}`);
}
console.log(`${Object.keys(crawl).length} pages, ${checked} links, ${problems.size} problems`);
process.exitCode = problems.size ? 1 : 0;
