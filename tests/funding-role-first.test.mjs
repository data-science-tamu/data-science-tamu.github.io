import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createPages } from '../src/templates.mjs';
import { escape, imageRenderer } from '../src/helpers.mjs';

const read = path => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const lab = JSON.parse(read('content/lab.json'));
const site = JSON.parse(read('content/site.json'));
const images = imageRenderer(new URL('../public', import.meta.url).pathname);

test('funding entries lead with the owner role and sponsor; only an exact PI role emphasizes the full line', () => {
  const body = createPages(site, lab, images).find(p => p.route === '/cv/').body;
  const section = body.split('<h2>Research Funding</h2>')[1].split('</section>')[0];
  const rows = [...section.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m => m[1]);
  assert.equal(rows.length, lab.faculty.funding.items.length);
  lab.faculty.funding.items.forEach((item, i) => {
    const lead = `${escape(item.role)}, ${escape(item.sponsor)} &middot; ${escape(item.period)} &middot; ${escape(item.amount)}`;
    const title = item.href ? `<a href="${escape(item.href)}">${escape(item.title)}</a>` : escape(item.title);
    assert.equal(rows[i], `<h3 class="funding-lead">${item.role === 'PI' ? `<strong>${lead}</strong>` : lead}</h3><p>${title}</p>${item.details ? `<p>${escape(item.details)}</p>` : ''}`);
  });
});
