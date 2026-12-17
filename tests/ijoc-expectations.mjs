import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { beforeCrider, beforeCriderHtml } from './crider-seamer-expectations.mjs';
import { beforeLiftVital, beforeLiftVitalHtml } from './lift-vital-expectations.mjs';

export const roster = 'https://pubsonline.informs.org/page/ijoc/merit-reviewer';
export const pdf = '/assets/documents/ijoc-meritorious-reviewer-2026.pdf';
export const image = '/assets/images/ijoc-meritorious-reviewer-2026.png';
const title = 'Meritorious Reviewer Award';
const journal = 'INFORMS Journal on Computing';
const linked = `<a href="${roster}">${title}</a>`;
export const award = { text: `${title}, ${journal}, 2026`, html: `${linked}, <em>${journal}</em>, 2026` };
export const news = {
  date: '2026.12.08',
  html: `Dr. Lee received the 2026 ${linked} from the <em>${journal}</em>. <a href="${pdf}">View the certificate (PDF)</a>.`,
  text: `Dr. Lee received the 2026 ${title} from the ${journal}. View the certificate (PDF).`,
  images: [image],
};

// Historical release tests use their original ordering only after validating both new records.
export function beforeIjoc(data) {
  const prior = beforeCrider(beforeLiftVital(data));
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
  html = beforeCriderHtml(beforeLiftVitalHtml(html, route), route);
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
    assert.equal(createHash('sha256').update(fragment).digest('hex'), 'a9ab2eb532b80c01f1a8ebc6aa2828c307f27a316303d2d2a7c7bdd69aa3d33d');
    html = html.replace(fragment, '');
  }
  return html;
}
