import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createPages } from '../src/templates.mjs';
import { escape, imageRenderer } from '../src/helpers.mjs';

const read = path => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const lab = JSON.parse(read('content/lab.json'));
const site = JSON.parse(read('content/site.json'));
const images = imageRenderer(new URL('../public', import.meta.url).pathname);

test('every grant is a bold role-first top-level bullet with nested title and detail bullets', () => {
  const body = createPages(site, lab, images).find(p => p.route === '/cv/').body;
  const section = body.split('<h2>Research Funding</h2>')[1].split('</section>')[0];
  const rows = lab.faculty.funding.items.map(item => {
    const lead = `${escape(item.role)}, ${escape(item.sponsor)}, ${escape(item.period)}, ${escape(item.amount)}`;
    const title = item.href ? `<a href="${escape(item.href)}">${escape(item.title)}</a>` : escape(item.title);
    return `<li><h3 class="funding-lead">${lead}</h3><ul><li>${title}</li>${item.details ? `<li>${escape(item.details)}</li>` : ''}</ul></li>`;
  });
  assert.equal(section, `</div><div><p>${escape(lab.faculty.funding.summary)}</p><ul class="funding-list">${rows.join('')}</ul></div>`);
  const css = read('public/assets/site.css');
  const leadStyle = css.match(/\.funding-list \.funding-lead\s*\{([^}]+)\}/)?.[1] || '';
  assert.match(leadStyle, /font-weight:\s*700;/);
  assert.match(leadStyle, /color:\s*#000;/);
});
