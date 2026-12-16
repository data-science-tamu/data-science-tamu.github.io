import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { dimensions, escape, imageRenderer } from "../src/helpers.mjs";
import { createPages, layout } from "../src/templates.mjs";
import { createResearchBrowsePages, resolveResearchIndex } from "../src/research-index.mjs";
import { beforeCrider, beforeCriderIndex, beforeCriderRaw, beforeCriderHtml, criderArticle, criderProject, criderRoutes } from "./crider-seamer-expectations.mjs";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const lab = JSON.parse(read("content/lab.json")), index = JSON.parse(read("content/research-index.json"));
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
  assert.deepEqual(lab.projects.at(-1), criderProject);
  assert.equal(hash(beforeCriderRaw(read("content/lab.json"))), previousLabHash);
  assert.deepEqual(lab, before, "Historical input restoration must not mutate current content");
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

test("the four authorized pages reuse one visible project, compact linked credit, field bullets and native figure viewer", () => {
  const all = pages(), expected = criderArticle();
  assert.deepEqual(all.filter(block).map((page) => page.route), criderRoutes);
  for (const page of all.filter(block)) {
    const article = block(page);
    assert.equal(article, expected, page.route);
    assert.equal(page.body.split(expected).length - 1, 1, page.route + ": no duplicate project");
    assert.ok(article.includes('<p class="small">' + criderProject.prefix.html + '</p>'));
    const fields = criderProject.paragraphs.map((item) => '<li><strong>' + item.label + '</strong>' + item.html.slice(item.label.length) + '</li>').join("");
    assert.ok(article.includes('<ul class="project-fields">' + fields + '</ul>'));
    assert.deepEqual([...article.matchAll(/href="(https:[^"]+)"/g)].map((match) => match[1]), [
      "https://commons.wikimedia.org/wiki/File:Automatic_Can_Seamer.jpg",
      "https://creativecommons.org/licenses/by-sa/4.0/",
    ]);
    assert.deepEqual([...article.matchAll(/<a href="([^"]+)"[^>]*data-figure-open/g)].map((match) => match[1]), [criderProject.image, criderProject.image]);
    assert.ok(article.includes('alt="' + escape(criderProject.alt) + '" width="2560" height="1504"'));
    assert.doesNotMatch(article, /<details|\shidden\b|aria-hidden="true"(?!>\&\#8599;)|project-publications|href="\/publication\//);
    const html = layout(site, page, lab.faculty.name, lab.research.areas, resolveResearchIndex(index, lab));
    assert.equal((html.match(/<dialog\b[^>]*id="figure-viewer"/g) || []).length, 1);
  }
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

test("a canonical Crider method edit propagates only to its four authorized pages without invented citations", () => {
  const data = structuredClone(lab), project = data.projects.find((item) => item.id === criderProject.id);
  assert.ok(project, "Canonical Crider project exists before in-memory refinement");
  const marker = " Canonical Crider method refinement.";
  project.paragraphs[1].text += marker;
  project.paragraphs[1].html += marker;
  const before = structuredClone({ data, index }), previous = pages(), next = pages(data);
  assert.deepEqual(next.filter((page, i) => page.body !== previous[i].body).map((page) => page.route), criderRoutes);
  const expected = block(next.find((page) => page.route === "/research/"));
  assert.ok(expected.includes(marker));
  for (const page of next.filter(block)) assert.equal(block(page), expected, page.route);
  assert.deepEqual({ data, index }, before);
});

test("historical restoration rejects missing, altered, duplicated, reordered or additionally mapped Crider data", () => {
  for (const mutate of [
    (data) => data.projects.pop(),
    (data) => data.projects.push(structuredClone(criderProject)),
    (data) => data.projects.unshift(data.projects.pop()),
    (data) => { data.projects.at(-1).paragraphs[0].text += " Changed"; },
    (data) => { data.projects.at(-1).prefix.html = "Missing attribution links"; },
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
  assert.throws(() => beforeCriderHtml(page.body.replace("Give operators early warning", "Changed goal"), page.route), /Exact approved Crider addition/);
  assert.throws(() => beforeCriderHtml(page.body + criderArticle(), page.route), /Exact approved Crider addition/);
});
