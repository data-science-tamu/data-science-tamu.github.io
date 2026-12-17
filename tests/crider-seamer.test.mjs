import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { dimensions, escape, imageRenderer } from "../src/helpers.mjs";
import { createPages, layout } from "../src/templates.mjs";
import { createResearchBrowsePages, resolveResearchIndex } from "../src/research-index.mjs";
import { beforeCrider, beforeCriderIndex, beforeCriderRaw, beforeCriderHtml, beforeCriderOverview, beforeCriderOverviewHtml, criderArticle, criderProject, criderOverviewProject, criderRoutes } from "./crider-seamer-expectations.mjs";
import { beforeTpt } from "./tpt-funding-expectations.mjs";
import { beforeLiftVital, beforeLiftVitalIndex, beforeLiftVitalRaw } from "./lift-vital-expectations.mjs";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
// Keep Crider's historical inventories and negative guards after validating the new addition.
const lab = beforeLiftVital(JSON.parse(read("content/lab.json"))), index = beforeLiftVitalIndex(JSON.parse(read("content/research-index.json")));
const site = JSON.parse(read("content/site.json")), img = imageRenderer(path.join(root, "public"));
const hash = (value) => createHash("sha256").update(value).digest("hex");
const previousLabHash = "b58301dec78e962568e6519085f196772b4c006c43425cba17fa1000e841ebfb";
const previousIndexHash = "3647e3be0a451b9e1e22684aec8dca8e435a6060a3ea9ae46d685f396a678f3b";
const pages = (data = lab, config = index) => [
  ...createPages(site, data, img),
  ...createResearchBrowsePages(resolveResearchIndex(config, data), data, img),
];
const block = (page) => page.body.match(/<article class="project" id="crider-seamer">[\s\S]*?<\/article>/)?.[0];

test("Crider is one exact appended canonical project and systems mapping; every prior lab byte is preserved", () => {
  const before = structuredClone(lab);
  assert.deepEqual(lab.projects.at(-1), criderOverviewProject);
  assert.equal(Object.hasOwn(lab.projects.at(-1), "prefix"), false);
  assert.equal(hash(beforeCriderRaw(beforeLiftVitalRaw(read("content/lab.json")))), previousLabHash);
  assert.deepEqual(lab, before, "Historical input restoration must not mutate current content");
});

test("Crider replaces Goal and Method with exactly the five approved paragraphs, identical text/HTML and period labels in order", () => {
  const project = lab.projects.find((item) => item.id === criderProject.id);
  assert.deepEqual(project.paragraphs, criderOverviewProject.paragraphs);
  assert.deepEqual(project.paragraphs.map((item) => item.label), ["Motivation.", "Objective.", "Challenges.", "Tasks.", "Results."]);
  for (const item of project.paragraphs) {
    assert.equal(item.text, item.html);
    assert.ok(item.text.startsWith(item.label + " "));
    assert.doesNotMatch(item.html, /^(?:Goal|Method):|<[^>]+>/);
  }
});

test("only the two existing Cannery 4.0 Phase 2 project mappings gain Crider at the end", () => {
  const before = structuredClone(index), historical = beforeCriderIndex(index);
  assert.equal(hash(JSON.stringify(historical, null, 2) + "\n"), previousIndexHash);
  const cannery = index.groups.flatMap((group) => group.items.filter((item) => item.funding.includes("Cannery 4.0 Phase 2")));
  assert.deepEqual(cannery.map((item) => item.slug), ["smart-manufacturing", "prognostics"]);
  for (const item of cannery) assert.equal(item.projects.at(-1), criderProject.id);
  assert.deepEqual(index, before);
});

test("the reviewed public Crider PNG retains its exact bytes, format and native dimensions", () => {
  const file = path.join(root, "public", criderProject.image);
  assert.ok(fs.existsSync(file), "Reviewed Crider figure must exist at its public path");
  const bytes = fs.readFileSync(file);
  assert.equal(hash(bytes), "82b4cb0faed36e207772a4b0e3e77c8b9a6b6fe7018eb440dfdfbc9117157139");
  assert.deepEqual([...bytes.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.deepEqual(dimensions(file), { width: 2560, height: 1504 });
});

test("the Crider provenance section retains required source attribution", () => {
  const sections = read("docs/source-provenance.md").split(/^## /m).filter((section) => section.startsWith("Crider can seamer\n"));
  assert.equal(sections.length, 1, "The public Crider attribution section must remain unique");
  const [heading, ...lines] = sections[0].split("\n");
  assert.equal(heading, "Crider can seamer");
  const section = lines.join("\n");
  for (const required of [
    "[local PNG](../public/assets/images/crider-seamer.png)",
    "[Automatic Can Seamer](https://commons.wikimedia.org/wiki/File:Automatic_Can_Seamer.jpg)",
    "by Maxzimum101",
    "resized crop",
    "[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)",
  ]) assert.ok(section.includes(required), "Crider attribution must retain " + required);
});

test("the four authorized pages retain the exact heading, fields and sole full-size caption link without extra links", () => {
  const all = pages(), expected = criderArticle();
  assert.deepEqual(all.filter(block).map((page) => page.route), criderRoutes);
  for (const page of all.filter(block)) {
    const article = block(page);
    assert.equal(article, expected, page.route);
    assert.equal(page.body.split(expected).length - 1, 1, page.route + ": no duplicate project");
    const fields = criderOverviewProject.paragraphs.map((item) => '<li><strong>' + item.label + '</strong>' + item.html.slice(item.label.length) + '</li>').join("");
    assert.ok(article.includes('<h3>' + escape(criderProject.title) + '</h3><ul class="project-fields">' + fields + '</ul>'));
    assert.deepEqual([...article.matchAll(/<li><strong>([^<]+)<\/strong>([^<]+)<\/li>/g)].map(([, label, text]) => ({ text: label + text, html: label + text, label })), criderOverviewProject.paragraphs);
    assert.equal(article.split('<ul class="project-fields">').length - 1, 1);
    assert.doesNotMatch(article, /<strong>(?:Goal|Method):<\/strong>/);
    const caption = article.match(/<figcaption>([\s\S]*?)<\/figcaption>/)[1];
    assert.equal(caption, escape(criderProject.title) + ' <a href="' + criderProject.image + '" data-figure-open data-figure-title="' + escape(criderProject.title) + '">View full-size figure <span aria-hidden="true">&#8599;</span></a>');
    assert.deepEqual([...article.matchAll(/\bhref="([^"]+)"/g)].map((match) => match[1]), [criderProject.image, criderProject.image]);
    assert.deepEqual([...article.matchAll(/<a href="([^"]+)"[^>]*data-figure-open/g)].map((match) => match[1]), [criderProject.image, criderProject.image]);
    assert.equal(article.split('data-figure-title="' + escape(criderProject.title) + '"').length - 1, 2);
    assert.ok(article.includes('aria-label="' + escape('View full-size figure: ' + criderProject.title) + '"'));
    assert.ok(article.includes('alt="' + escape(criderProject.alt) + '" width="2560" height="1504"'));
    assert.doesNotMatch(article, /<details|\shidden\b|aria-hidden="true"(?!>\&\#8599;)|project-publications|href="\/publication\//);
    const html = layout(site, page, lab.faculty.name, lab.research.areas, resolveResearchIndex(index, lab));
    assert.doesNotMatch(html, /Image credit|https:\/\/github\.com\/data-science-tamu\/data-science-tamu\.github\.io\/blob\/main\/docs\/source-provenance\.md#crider-can-seamer/);
    assert.doesNotMatch(html, /Anticipating Can Seamer Stoppages|Representative photo:|Maxzimum101|CC BY-SA|creativecommons\.org|commons\.wikimedia\.org\/wiki\/File:Automatic_Can_Seamer/);
    assert.equal((html.match(/<dialog\b[^>]*id="figure-viewer"/g) || []).length, 1);
  }
});

test("reversing exactly the approved overview, title and removed prefix restores the previous Crider data and HTML", () => {
  const before = structuredClone(lab), data = beforeCriderOverview(lab);
  const oldTitle = "Anticipating Can Seamer Stoppages (Crider Foods)";
  const prefix = {
    text: "Representative photo: Automatic Can Seamer by Maxzimum101 (cropped and resized), CC BY-SA 4.0.",
    html: 'Representative photo: <a href="https://commons.wikimedia.org/wiki/File:Automatic_Can_Seamer.jpg">Automatic Can Seamer</a> by Maxzimum101 (cropped and resized), <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.',
  };
  const { id, paragraphs, image, alt } = data.projects.at(-1);
  data.projects[data.projects.length - 1] = { id, title: oldTitle, prefix, paragraphs, image, alt };
  assert.equal(hash(JSON.stringify(beforeTpt(data), null, 2) + "\n"), "a624a1b5fa4fb506bed838e60503af20d5b75bf44d0d3e2d951d603b557c8428");
  const current = pages(), historical = pages(data);
  assert.deepEqual(current.filter((page, i) => page.body !== historical[i].body).map((page) => page.route), criderRoutes);
  for (const [i, page] of current.entries()) {
    const body = beforeCriderOverviewHtml(page.body, page.route), article = block({ body });
    const restored = article ? body.replace(article, article.replace('</h3>', '</h3><p class="small">' + prefix.html + '</p>')).replaceAll(escape(criderProject.title), escape(oldTitle)) : body;
    assert.equal(restored, historical[i].body, page.route);
  }
  assert.deepEqual(lab, before);
});

test("reversing only the exact approved overview restores the former fields and changes only the four authorized page bodies", () => {
  const before = structuredClone(lab), data = beforeCriderOverview(lab);
  assert.deepEqual(data.projects.at(-1), criderProject);
  const current = pages(), historical = pages(data);
  assert.deepEqual(current.map((page) => page.route), historical.map((page) => page.route));
  assert.deepEqual(current.filter((page, i) => page.body !== historical[i].body).map((page) => page.route), criderRoutes);
  for (const [i, page] of current.entries()) {
    assert.equal(beforeCriderOverviewHtml(page.body, page.route), historical[i].body, page.route);
    assert.equal(page.title, historical[i].title, page.route);
    assert.equal(page.description, historical[i].description, page.route);
  }
  assert.deepEqual(lab, before);
});

test("reversing only the new rendered fragments restores every previous page without changing routes or unrelated output", () => {
  const before = structuredClone({ lab, index });
  const historical = pages(beforeCrider(lab), beforeCriderIndex(index));
  const current = pages();
  assert.deepEqual(current.map((page) => page.route), historical.map((page) => page.route));
  for (const [i, page] of current.entries())
    assert.equal(beforeCriderHtml(page.body, page.route), historical[i].body, page.route);
  assert.deepEqual({ lab, index }, before);
});

test("a canonical Crider Tasks edit propagates only to its four authorized pages without invented citations", () => {
  const data = structuredClone(lab), project = data.projects.find((item) => item.id === criderProject.id);
  assert.ok(project, "Canonical Crider project exists before in-memory refinement");
  const tasks = project.paragraphs.find((item) => item.label === "Tasks.");
  assert.ok(tasks, "Approved Tasks paragraph exists before in-memory refinement");
  const marker = " Canonical Crider Tasks refinement.";
  tasks.text += marker;
  tasks.html += marker;
  const before = structuredClone({ data, index }), previous = pages(), next = pages(data);
  assert.deepEqual(next.filter((page, i) => page.body !== previous[i].body).map((page) => page.route), criderRoutes);
  const expected = block(next.find((page) => page.route === "/research/"));
  assert.ok(expected.includes(marker));
  for (const page of next.filter(block)) assert.equal(block(page), expected, page.route);
  assert.deepEqual({ data, index }, before);
});

test("overview restoration rejects changes to every approved field, missing, duplicate, reordered, old or extra paragraphs", () => {
  const mutations = criderOverviewProject.paragraphs.flatMap((_, i) => ["text", "html", "label"].flatMap((key) => [
    (project) => { project.paragraphs[i][key] += " Changed"; },
    (project) => { delete project.paragraphs[i][key]; },
  ]));
  mutations.push(
    (project) => project.paragraphs.pop(),
    (project) => project.paragraphs.push(structuredClone(project.paragraphs[0])),
    (project) => project.paragraphs.reverse(),
    (project) => { project.paragraphs = structuredClone(criderProject.paragraphs); },
    (project) => project.paragraphs.unshift(structuredClone(criderProject.paragraphs[0])),
    (project) => project.paragraphs.push(structuredClone(criderProject.paragraphs[1])),
    (project) => { project.paragraphs[0].kind = "paragraph"; },
  );
  for (const mutate of mutations) {
    const data = structuredClone(lab);
    mutate(data.projects.at(-1));
    const before = structuredClone(data);
    assert.throws(() => beforeCriderOverview(data), /Exact approved Crider addition/);
    assert.throws(() => beforeCrider(data), /Exact approved Crider addition/);
    assert.deepEqual(data, before, "Rejected restoration must not mutate its input");
  }
});

test("historical restoration rejects missing, altered, duplicated, reordered or additionally mapped Crider data", () => {
  for (const mutate of [
    (data) => data.projects.pop(),
    (data) => data.projects.push(structuredClone(criderProject)),
    (data) => data.projects.unshift(data.projects.pop()),
    (data) => { data.projects.at(-1).title += " Changed"; },
    (data) => { data.projects.at(-1).paragraphs[0].text += " Changed"; },
    (data) => { data.projects.at(-1).prefix = { text: "Unexpected credit", html: "Unexpected credit" }; },
    (data) => data.projects.at(-1).paragraphs.push({ kind: "citation", recordId: "J12" }),
    (data) => data.research.areas[1].projects.push(criderProject.id),
    (data) => data.research.areas[0].projects.unshift(data.research.areas[0].projects.pop()),
  ]) {
    const data = structuredClone(lab);
    mutate(data);
    assert.throws(() => beforeCrider(data), /Exact approved Crider addition/);
  }
  for (const mutate of [
    (data) => data.groups[0].items[0].projects.pop(),
    (data) => data.groups[0].items[0].projects.push(criderProject.id),
    (data) => data.groups[0].items[0].projects.unshift(data.groups[0].items[0].projects.pop()),
    (data) => data.groups[0].items[1].projects.push(criderProject.id),
  ]) {
    const data = structuredClone(index);
    mutate(data);
    assert.throws(() => beforeCriderIndex(data), /Exact approved Crider addition/);
  }
});

test("historical restoration cannot hide unrelated content edits or altered Crider HTML", () => {
  const data = structuredClone(lab);
  data.projects[0].title += " Unapproved";
  assert.notEqual(hash(JSON.stringify(beforeCrider(data), null, 2) + "\n"), previousLabHash);
  const config = structuredClone(index);
  config.groups[0].items[0].publications.reverse();
  assert.notEqual(hash(JSON.stringify(beforeCriderIndex(config), null, 2) + "\n"), previousIndexHash);
  const page = pages().find((item) => item.route === "/research/");
  const target = "In high-speed food manufacturing";
  assert.ok(page.body.includes(target), "Mutation target must exist in the approved overview");
  assert.throws(() => beforeCriderHtml(page.body.replace(target, "Changed motivation"), page.route), /Exact approved Crider addition/);
  assert.throws(() => beforeCriderHtml(page.body.replace(target, '<a href="/unapproved/">' + target + '</a>'), page.route), /Exact approved Crider addition/);
  assert.throws(() => beforeCriderHtml(page.body + criderArticle(), page.route), /Exact approved Crider addition/);
});

test("historical HTML restoration rejects altered text, labels, order, missing, duplicate or old overview fields", () => {
  const page = pages().find((item) => item.route === "/research/");
  const fields = page.body.match(/<article class="project" id="crider-seamer">[\s\S]*?(<ul class="project-fields">[\s\S]*?<\/ul>)/)[1];
  const items = [...fields.matchAll(/<li>[\s\S]*?<\/li>/g)].map((match) => match[0]);
  assert.equal(items.length, 5);
  const oldFields = criderArticle(criderProject).match(/<ul class="project-fields">[\s\S]*?<\/ul>/)[0];
  for (const replacement of [
    fields.replace("In high-speed food manufacturing", "Changed motivation"),
    fields.replace("<strong>Motivation.</strong>", "<strong>Motivation:</strong>"),
    fields.replace("<strong>Tasks.</strong>", "Tasks."),
    fields.replace("CNN–Transformer", "CNN-Transformer"),
    '<ul class="project-fields">' + items.toReversed().join("") + '</ul>',
    fields.replace(items[0], ""),
    fields.replace(items[0], items[0] + items[0]),
    oldFields,
  ]) {
    const changed = page.body.replace(fields, replacement);
    assert.notEqual(changed, page.body, "Each HTML mutation must change the approved overview");
    assert.throws(() => beforeCriderOverviewHtml(changed, page.route), /Exact approved Crider addition/);
    assert.throws(() => beforeCriderHtml(changed, page.route), /Exact approved Crider addition/);
  }
});
