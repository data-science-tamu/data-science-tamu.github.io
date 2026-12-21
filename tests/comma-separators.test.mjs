import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createPages, layout } from '../src/templates.mjs';
import { createResearchBrowsePages, resolveResearchIndex } from '../src/research-index.mjs';
import { escape, imageRenderer } from '../src/helpers.mjs';

const read = path => JSON.parse(fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const lab = read('content/lab.json'), site = read('content/site.json');
const images = imageRenderer(new URL('../public/', import.meta.url).pathname);
const groups = resolveResearchIndex(read('content/research-index.json'), lab);
const browsePages = createResearchBrowsePages(groups, lab, images);

test('every page including 404 has the exact comma-separated footer and no middot text separators', () => {
  const pages = [...createPages(site, lab, images), ...browsePages,
    { route: '/404.html', title: 'Page Not Found', description: '', body: '' }];
  const footerBottom = '<div class="footer-bottom"><span>Data Science Lab, Texas A&amp;M University</span><a href="#main">Back to top <span aria-hidden="true">&#8593;</span></a></div></footer>';
  for (const page of pages) {
    const html = layout(site, page, lab.faculty.name, lab.research.areas, groups);
    assert.equal(html.match(/<div class="footer-bottom">[\s\S]*?<\/footer>/)?.[0], footerBottom, page.route);
    assert.doesNotMatch(html, /&middot;|&#0*183;|&#x0*b7;|·/i, page.route);
  }
});

test('every browse funding section has exact comma-space metadata and preserves titles and scheduled-start notes', () => {
  for (const item of groups.flatMap(group => group.items)) {
    const body = browsePages.find(page => page.route === item.route).body;
    const rows = item.funding.map(award => '<li><h3><a href="/cv/">' + escape(award.title) + '</a></h3><p class="small">' +
      escape(award.sponsor) + ', ' + escape(award.role) + ', ' + escape(award.period) + '</p>' +
      (award.startNote ? '<p class="small research-browse-start">' + escape(award.startNote) + '</p>' : '') + '</li>');
    const section = body.match(/<section class="research-browse-section"><h2>Funded Research<\/h2>[\s\S]*?<\/section>/)?.[0];
    assert.equal(section, rows.length ? '<section class="research-browse-section"><h2>Funded Research</h2><ul class="research-browse-list">' + rows.join('') + '</ul></section>' : undefined, item.route);
  }
});
