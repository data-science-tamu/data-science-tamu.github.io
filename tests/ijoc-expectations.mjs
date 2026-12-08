import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';

export const roster = 'https://pubsonline.informs.org/page/ijoc/merit-reviewer';
export const pdf = '/assets/documents/ijoc-meritorious-reviewer-2026.pdf';
export const image = '/assets/images/ijoc-meritorious-reviewer-2026.png';
const title = 'Meritorious Reviewer Award';
const journal = 'INFORMS Journal on Computing';
const linked = `<a href="${roster}">${title}</a>`;
export const award = { text: `${title}, ${journal}, 2026`, html: `${linked}, <em>${journal}</em>, 2026` };
export const news = {
  date: '2026.12.08',
  html: `Jaesung Lee received the 2026 ${linked} from the <em>${journal}</em> for his peer review work. <a href="${pdf}">View the certificate (PDF)</a>.`,
  text: `Jaesung Lee received the 2026 ${title} from the ${journal} for his peer review work. View the certificate (PDF).`,
  images: [image],
};

// Historical release tests use their original ordering only after validating both new records.
export function beforeIjoc(data) {
  const prior = structuredClone(data);
  assert.deepEqual(prior.faculty.awards.shift(), award);
  assert.deepEqual(prior.news.shift(), news);
  assert.ok(!prior.faculty.awards.some(a => a.html.includes(roster)));
  assert.ok(!prior.news.some(n => n.date === news.date || n.images.includes(image)));
  return prior;
}
export function priorRaw(raw) {
  const data = JSON.parse(raw);
  assert.equal(raw, JSON.stringify(data, null, 2) + '\n');
  return JSON.stringify(beforeIjoc(data), null, 2) + '\n';
}

// Undo only this release's exact rendered fragments for older layout snapshots.
export function priorHtml(html, route) {
  if (!['/', '/cv/', '/news/'].includes(route)) return html;
  if (route !== '/news/') {
    const row = `<li>${award.html}</li>`;
    assert.ok(html.includes(row));
    html = html.replace(row, '');
  }
  if (route === '/') {
    const prefix = '<div class="latest-news">';
    const summary = `<article><time datetime="2026-12-08">2026.12.08</time><p>${news.html}</p></article>`;
    assert.ok(html.includes(prefix + summary));
    const lab = JSON.parse(fs.readFileSync(new URL('../content/lab.json', import.meta.url)));
    const previous = beforeIjoc(lab).news[2];
    assert.equal(previous.date, '2026.10.21');
    const displaced = `<article><time datetime="2026-10-21">2026.10.21</time><p>${previous.html}</p></article>`;
    html = html.replace(prefix + summary, prefix).replace('<a href="/news/">All lab news', displaced + '<a href="/news/">All lab news');
  }
  if (route === '/news/') {
    const fragment = html.match(/<article class="news-entry" id="news-2026-12-08">[\s\S]*?<\/article>/)?.[0];
    assert.ok(fragment);
    assert.equal(createHash('sha256').update(fragment).digest('hex'), '1fe82c1bedebdd9b0a1401c57a2820a02e8fd5385fc76f08db259ee0c886659c');
    html = html.replace(fragment, '');
  }
  return html;
}
