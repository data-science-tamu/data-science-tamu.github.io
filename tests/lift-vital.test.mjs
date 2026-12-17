import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { dimensions, escape, imageRenderer } from "../src/helpers.mjs";
import { createPages, layout } from "../src/templates.mjs";
import { createResearchBrowsePages, resolveResearchIndex } from "../src/research-index.mjs";
import { beforeLiftVital, beforeLiftVitalIndex, beforeLiftVitalRaw, beforeLiftVitalHtml, liftVitalProject, liftVitalRoutes, liftVitalArticle, liftVitalIndexLink } from "./lift-vital-expectations.mjs";

const read = (file) => fs.readFileSync(new URL("../" + file, import.meta.url), "utf8");
const lab = JSON.parse(read("content/lab.json")), index = JSON.parse(read("content/research-index.json"));
const site = JSON.parse(read("content/site.json")), img = imageRenderer(new URL("../public/", import.meta.url).pathname);
const hash = (value) => createHash("sha256").update(value).digest("hex");
const json = (value) => JSON.stringify(value, null, 2) + "\n";
const previousLabHash = "44f5660542af0a009210cb11bcc6dc45162cdd1a00a27fa701dea5c964414407";
const previousIndexHash = "7de36af4852bb4796f801b2b2137f5babea24fef9b22edfc7e508b01d83998b2";
const pages = (data = lab, config = index) => [
  ...createPages(site, data, img),
  ...createResearchBrowsePages(resolveResearchIndex(config, data), data, img),
];
const block = (page) => page.body.match(/<article class="project" id="lift-vital">[\s\S]*?<\/article>/)?.[0];
const rejection = /Exact approved LIFT VITAL addition/;

test("LIFT VITAL appends the exact approved title, five fields and sole processes mapping, preserving every previous lab byte", () => {
  const before = structuredClone(lab);
  assert.deepEqual(lab.projects.at(-1), liftVitalProject);
  assert.deepEqual(liftVitalProject.paragraphs.map((item) => item.label), ["Motivation.", "Objective.", "Challenges.", "Tasks.", "Results."]);
  assert.equal(lab.projects.length, 10);
  assert.equal(hash(beforeLiftVitalRaw(read("content/lab.json"))), previousLabHash);
  assert.deepEqual(lab, before);
});

test("only Advanced Manufacturing and Virtual Testing project lists append LIFT VITAL; all previous index bytes remain exact", () => {
  const before = structuredClone(index);
  assert.equal(read("content/research-index.json"), json(index));
  assert.equal(hash(json(beforeLiftVitalIndex(index))), previousIndexHash);
  assert.deepEqual(index, before);
});

test("the approved public PNG has its exact bytes, mode and native dimensions", () => {
  const file = new URL("../public" + liftVitalProject.image, import.meta.url);
  assert.ok(fs.existsSync(file), "Approved LIFT VITAL figure must exist");
  const bytes = fs.readFileSync(file);
  assert.equal(hash(bytes), "a17393de7a2911d6bff18c09166d70d475c7acf5a9a5c521383ae12ce2df6764");
  assert.deepEqual([...bytes.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
  assert.equal(fs.statSync(file).mode & 0o777, 0o644);
  assert.deepEqual(dimensions(file), { width: 2560, height: 1504 });
});

test("all four authorized pages automatically share the exact complete article, labeled bullets and full-size links", () => {
  const all = pages(), expected = liftVitalArticle();
  assert.deepEqual(all.filter(block).map((page) => page.route), liftVitalRoutes);
  const fields = liftVitalProject.paragraphs.map((item) => '<li><strong>' + item.label + '</strong>' + item.text.slice(item.label.length) + '</li>').join("");
  for (const page of all.filter(block)) {
    const article = block(page);
    assert.equal(article, expected, page.route);
    assert.equal(page.body.split(expected).length - 1, 1, page.route);
    assert.equal(article.match(/<div class="project-text">([\s\S]*?)<\/div>/)[1], '<h3>' + escape(liftVitalProject.title) + '</h3><ul class="project-fields">' + fields + '</ul>');
    assert.equal(article.match(/<figcaption>([\s\S]*?)<\/figcaption>/)[1], escape(liftVitalProject.title) + ' <a href="' + liftVitalProject.image + '" data-figure-open data-figure-title="' + escape(liftVitalProject.title) + '">View full-size figure <span aria-hidden="true">&#8599;</span></a>');
    assert.deepEqual([...article.matchAll(/\bhref="([^"]+)"/g)].map((match) => match[1]), [liftVitalProject.image, liftVitalProject.image]);
    assert.ok(article.includes('alt="' + escape(liftVitalProject.alt) + '" width="2560" height="1504"'));
    assert.doesNotMatch(article, /project-collaborators|project-publications|<p class="small">|<details|\shidden\b|credit|citation/i);
    const html = layout(site, page, lab.faculty.name, lab.research.areas, resolveResearchIndex(index, lab));
    assert.equal((html.match(/<dialog\b[^>]*id="figure-viewer"/g) || []).length, 1);
  }
  const overview = all.find((page) => page.route === "/research/");
  const links = overview.body.match(/<nav class="project-index"[^>]*>([\s\S]*?)<\/nav>/)[1];
  assert.ok(links.endsWith(liftVitalIndexLink), "The shared overview automatically appends the index link");
  assert.ok(overview.body.endsWith(expected + '</section>'), "The shared overview automatically appends the article");
});

test("removing only the asserted approved fragments restores all previous page bodies and metadata without mutation", () => {
  const before = structuredClone({ lab, index });
  const historicalLab = beforeLiftVital(lab), historicalIndex = beforeLiftVitalIndex(index);
  const current = pages(), previous = pages(historicalLab, historicalIndex);
  assert.deepEqual(current.map((page) => page.route), previous.map((page) => page.route));
  assert.deepEqual(current.filter((page, i) => page.body !== previous[i].body).map((page) => page.route), liftVitalRoutes);
  for (const [i, page] of current.entries()) {
    assert.equal(beforeLiftVitalHtml(page.body, page.route), previous[i].body, page.route);
    assert.equal(page.title, previous[i].title, page.route);
    assert.equal(page.description, previous[i].description, page.route);
    assert.equal(beforeLiftVitalHtml(layout(site, page, lab.faculty.name, lab.research.areas, resolveResearchIndex(index, lab)), page.route), layout(site, previous[i], historicalLab.faculty.name, historicalLab.research.areas, resolveResearchIndex(historicalIndex, historicalLab)), page.route + ": complete document");
  }
  assert.deepEqual({ lab, index }, before);
});

test("historical removal rejects missing, changed, extra, duplicate, reordered and additionally mapped project data", () => {
  const mutations = Object.keys(liftVitalProject).flatMap((key) => [
    (data) => { delete data.projects.at(-1)[key]; },
  ]);
  for (const i of liftVitalProject.paragraphs.keys()) for (const key of ["text", "html", "label"])
    mutations.push((data) => { data.projects.at(-1).paragraphs[i][key] += " Changed"; });
  mutations.push(
    (data) => data.projects.pop(),
    (data) => data.projects.push(structuredClone(liftVitalProject)),
    (data) => data.projects.unshift(data.projects.pop()),
    (data) => { data.projects.at(-1).title += " Changed"; },
    (data) => { data.projects.at(-1).prefix = { text: "Extra", html: "Extra" }; },
    (data) => { data.projects.at(-1).imageCreditUrl = "https://example.invalid/"; },
    (data) => data.projects.at(-1).paragraphs.pop(),
    (data) => data.projects.at(-1).paragraphs.reverse(),
    (data) => data.projects.at(-1).paragraphs.push({ kind: "citation", recordId: "J12" }),
    (data) => data.research.areas[0].projects.push(liftVitalProject.id),
    (data) => data.research.areas[1].projects.pop(),
    (data) => data.research.areas[1].projects.push(liftVitalProject.id),
    (data) => data.research.areas[1].projects.reverse(),
  );
  for (const mutate of mutations) {
    const data = structuredClone(lab);
    mutate(data);
    const before = structuredClone(data);
    assert.throws(() => beforeLiftVital(data), rejection);
    assert.deepEqual(data, before);
  }
  for (const mutate of [
    (data) => data.groups[0].items[1].projects.pop(),
    (data) => data.groups[0].items[1].projects.push(liftVitalProject.id),
    (data) => data.groups[0].items[1].projects.reverse(),
    (data) => data.groups[1].items[6].projects.pop(),
    (data) => data.groups[1].items[6].projects.push(liftVitalProject.id),
    (data) => data.groups[0].items[0].projects.push(liftVitalProject.id),
  ]) {
    const data = structuredClone(index);
    mutate(data);
    const before = structuredClone(data);
    assert.throws(() => beforeLiftVitalIndex(data), rejection);
    assert.deepEqual(data, before);
  }
});

test("historical removal cannot hide unrelated changes or changed, missing, duplicate or misplaced HTML", () => {
  const data = structuredClone(lab), config = structuredClone(index);
  data.projects[0].title += " Unapproved";
  config.groups[0].items[1].funding.push("Unapproved funding");
  assert.notEqual(hash(json(beforeLiftVital(data))), previousLabHash);
  assert.notEqual(hash(json(beforeLiftVitalIndex(config))), previousIndexHash);
  const page = pages().find((page) => page.route === "/research/"), article = liftVitalArticle();
  for (const html of [
    page.body.replace("Conventional qualification", "Changed motivation"),
    page.body.replace(article, article.replace("<strong>Tasks.</strong>", "Tasks.")),
    page.body.replace(article, ""),
    page.body + article,
    page.body.replace(liftVitalIndexLink, ""),
    page.body + liftVitalIndexLink,
  ]) assert.throws(() => beforeLiftVitalHtml(html, page.route), rejection);
  assert.throws(() => beforeLiftVitalHtml(article, "/research/ai-for-systems/"), rejection);
  const virtual = pages().find((page) => page.route === liftVitalRoutes.at(-1));
  const document = layout(site, virtual, lab.faculty.name, lab.research.areas, resolveResearchIndex(index, lab));
  const viewer = document.match(/<dialog\b[\s\S]*?<\/dialog>/)[0];
  for (const html of [
    document.replace(viewer, ""),
    document.replace(viewer, viewer.replace(">Close</button>", ">Changed</button>")),
    document + viewer,
    document.replace('<h2>Research Projects</h2>', '<h2>Changed</h2>'),
  ]) assert.throws(() => beforeLiftVitalHtml(html, virtual.route), rejection);
});
