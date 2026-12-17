import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { createPages } from "../src/templates.mjs";
import { createResearchBrowsePages, resolveResearchIndex } from "../src/research-index.mjs";
import { escape, imageRenderer } from "../src/helpers.mjs";
import { beforeTpt, beforeTptIndex, beforeTptHtml, tptAward, tptFundingRow, tptPartners, fundingSummary, healthcareSummary } from "./tpt-funding-expectations.mjs";
import { beforeCriderOverview, beforeCriderOverviewHtml } from "./crider-seamer-expectations.mjs";
import { beforeLiftVital, beforeLiftVitalIndex, beforeLiftVitalRaw } from "./lift-vital-expectations.mjs";

const read = (file) => fs.readFileSync(new URL("../" + file, import.meta.url), "utf8");
// Preserve the funding release's exact inventories and mutation targets.
const lab = beforeLiftVital(JSON.parse(read("content/lab.json"))), index = beforeLiftVitalIndex(JSON.parse(read("content/research-index.json")));
const site = JSON.parse(read("content/site.json")), img = imageRenderer(new URL("../public/", import.meta.url).pathname);
const hash = (value) => createHash("sha256").update(value).digest("hex");
const json = (data) => JSON.stringify(data, null, 2) + "\n";
const previousLabHash = "ae50085106087d47f473b7ed9d38091dc2fc16cccb9329f35e9220b7a821a007";
const previousIndexHash = "63c19eb9b879a03ef3a36e33c3405426beaa02ce51e3f3a2b6f432f88ed08c7c";
const pages = (data = lab, config = index) => [
  ...createPages(site, data, img),
  ...createResearchBrowsePages(resolveResearchIndex(config, data), data, img),
];
const before07e063e = (data) => {
  const historical = beforeTpt(beforeCriderOverview(data));
  const crider = historical.projects.find((project) => project.id === "crider-seamer");
  assert.equal(Object.hasOwn(crider, "imageCreditUrl"), false);
  // Restore the deleted credit only on the copy used for the 07e063e fingerprint.
  crider.imageCreditUrl = "https://github.com/data-science-tamu/data-science-tamu.github.io/blob/main/docs/source-provenance.md#crider-can-seamer";
  return historical;
};

test("TPT is the exact first funding record and only the approved lab fields differ from 07e063e", () => {
  const before = structuredClone(lab);
  assert.deepEqual(lab.faculty.funding.items[0], tptAward);
  assert.equal(lab.faculty.funding.summary, fundingSummary);
  assert.deepEqual(lab.faculty.partners.groups[1].items, tptPartners);
  assert.equal(beforeLiftVitalRaw(read("content/lab.json")), json(lab));
  assert.equal(hash(json(before07e063e(lab))), previousLabHash);
  assert.deepEqual(lab, before, "Historical restoration preserves maintained input");
});

test("project totals become 3,127,219 while federal and federal PI totals remain exact", () => {
  const amount = (item) => Number(item.amount.match(/^Project total: \$([\d,]+)/)[1].replaceAll(",", ""));
  const federal = lab.faculty.funding.items.filter((item) => /^(?:National Institutes of Health|National Science Foundation|LIFT \/ U\.S\. Department of War)/.test(item.sponsor));
  const total = (items) => items.reduce((sum, item) => sum + amount(item), 0);
  assert.equal(total(lab.faculty.funding.items), 3127219);
  assert.equal(total(federal), 2955591);
  assert.equal(total(federal.filter((item) => item.role === "PI")), 1935591);
});

test("TPT leads healthcare funding and the summary covers gait and bone research; every prior mapping is unchanged", () => {
  const before = structuredClone(index);
  const healthcare = index.groups[0].items.find((item) => item.slug === "healthcare-biomechanics");
  assert.equal(healthcare.funding[0], tptAward.title);
  assert.equal(healthcare.summary, healthcareSummary);
  const raw = read("content/research-index.json");
  assert.equal(raw, json(JSON.parse(raw)));
  assert.equal(json(beforeLiftVitalIndex(JSON.parse(raw))), json(index));
  assert.equal(hash(json(beforeTptIndex(index))), previousIndexHash);
  assert.deepEqual(index, before);
});

test("the standard funding row, adjacent home partner and healthcare award preserve all other page output", () => {
  const current = pages(), previous = pages(beforeTpt(beforeCriderOverview(lab)), beforeTptIndex(index));
  assert.deepEqual(current.map((page) => page.route), previous.map((page) => page.route));
  for (const [i, page] of current.entries()) {
    assert.equal(beforeTptHtml(beforeCriderOverviewHtml(page.body, page.route), page.route), previous[i].body, page.route);
    assert.equal(page.description, page.route === "/research/browse/topics/healthcare-biomechanics/" ? healthcareSummary : previous[i].description);
    assert.equal(page.title, previous[i].title);
  }
  assert.ok(current.find((page) => page.route === "/cv/").body.includes(tptFundingRow));
  assert.deepEqual(current.filter((page) => page.body.includes(tptAward.title)).map((page) => page.route), ["/cv/", "/research/browse/topics/healthcare-biomechanics/"]);
});

test("historical lab restoration rejects changes to every new field, extra fields, missing, duplicate or misplaced additions", () => {
  const mutations = Object.keys(tptAward).flatMap((key) => [
    (data) => { data.faculty.funding.items[0][key] += " Changed"; },
    (data) => { delete data.faculty.funding.items[0][key]; },
  ]);
  mutations.push(
    (data) => { data.faculty.funding.items[0].href = "https://example.invalid/"; },
    (data) => { data.faculty.funding.items[0].id = "unapproved"; },
    (data) => { data.faculty.funding.items[0].amount += "; my share: $1"; },
    (data) => data.faculty.funding.items.shift(),
    (data) => data.faculty.funding.items.push(structuredClone(tptAward)),
    (data) => data.faculty.funding.items.push(data.faculty.funding.items.shift()),
    (data) => { data.faculty.funding.summary += " Changed"; },
    (data) => data.faculty.partners.groups[1].items.splice(5, 1),
    (data) => data.faculty.partners.groups[1].items.push(tptAward.sponsor),
    (data) => data.faculty.partners.groups[1].items.reverse(),
  );
  for (const mutate of mutations) {
    const data = structuredClone(lab);
    mutate(data);
    assert.throws(() => beforeTpt(data), /Exact approved TPT addition/);
  }
});

test("historical index restoration rejects a missing, duplicated, reordered or additionally mapped award and altered summary", () => {
  for (const mutate of [
    (data) => data.groups[0].items[3].funding.shift(),
    (data) => data.groups[0].items[3].funding.push(tptAward.title),
    (data) => data.groups[0].items[3].funding.reverse(),
    (data) => data.groups[1].items[0].funding.push(tptAward.title),
    (data) => { data.groups[0].items[3].summary += " Completed results"; },
  ]) {
    const data = structuredClone(index);
    mutate(data);
    assert.throws(() => beforeTptIndex(data), /Exact approved TPT addition/);
  }
});

test("exact normalization cannot hide unrelated data edits or altered, missing or duplicated rendered additions", () => {
  const data = structuredClone(lab), config = structuredClone(index);
  data.projects.at(-1).title += " Changed";
  config.groups[0].items[0].publications.reverse();
  assert.equal(hash(json(before07e063e(lab))), previousLabHash, "Unchanged content must match before the unrelated mutation");
  assert.notEqual(hash(json(before07e063e(data))), previousLabHash);
  assert.notEqual(hash(json(beforeTptIndex(config))), previousIndexHash);
  for (const page of pages().filter((page) => ["/", "/cv/", "/research/browse/topics/healthcare-biomechanics/"].includes(page.route))) {
    const fragment = page.route === "/" ? '<li>' + escape(tptAward.sponsor) + '</li>' : page.route === "/cv/" ? tptFundingRow : '<p class="lead">' + healthcareSummary + '</p>';
    assert.ok(page.body.includes(fragment));
    for (const replacement of ["", fragment + fragment, fragment.replace("Texas", "Changed Texas").replace("Bone-property", "Changed Bone-property")])
      assert.throws(() => beforeTptHtml(page.body.replace(fragment, replacement), page.route), /Exact approved TPT addition/);
  }
});
