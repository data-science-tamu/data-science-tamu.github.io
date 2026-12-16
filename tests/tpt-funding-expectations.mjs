import assert from "node:assert/strict";
import { escape } from "../src/helpers.mjs";
import { approvedPartners } from "./people-partner-expectations.mjs";

export const tptAward = {
  role: "Co-PI",
  sponsor: "Texas A&M University Division of Research",
  title: "Toward Early Dementia Risk Assessment Through Probabilistic Modeling of Gait Characteristics from Minimal Wearable Sensors",
  period: "03/2027–02/2028",
  amount: "Project total: $50,000",
  details: "Targeted Proposal Teams (TPT) Collaborative Seed Grants. PI: Jangho Park. Other Co-PIs: Jeong Ho Kim and Marcia G. Ory. My role: Lead statistical modeling and validation.",
};
export const fundingSummary = "Awarded research funding: $3.13 million in total project funding ($2.96 million federal); $1.94 million in federal PI funding.";
const previousFundingSummary = "Awarded research funding: $3.08 million in total project funding ($2.96 million federal); $1.94 million in federal PI funding.";
export const healthcareSummary = "Bone-property inference and research supporting personalized fracture assessment, implant evaluation, surgical planning and gait-based dementia risk assessment.";
const previousHealthcareSummary = "Bone-property inference and research supporting personalized fracture assessment, implant evaluation and surgical planning.";
const message = "Exact approved TPT addition";
const count = (values, value) => values.filter((item) => item === value).length;
const previousPartners = approvedPartners.groups[1].items;
export const tptPartners = [...previousPartners.slice(0, 5), tptAward.sponsor, ...previousPartners.slice(5)];

// Validate each new field and position before restoring the unchanged release hashes.
export function beforeTpt(lab) {
  const data = structuredClone(lab), funding = data.faculty.funding;
  assert.equal(count(funding.items.map((item) => item.title), tptAward.title), 1, message);
  assert.deepEqual(funding.items.shift(), tptAward, message);
  assert.equal(funding.summary, fundingSummary, message);
  funding.summary = previousFundingSummary;
  const partners = data.faculty.partners.groups[1];
  assert.equal(partners.title, "Funding Partners", message);
  assert.deepEqual(partners.items, tptPartners, message);
  partners.items.splice(5, 1);
  return data;
}

export function beforeTptIndex(index) {
  const data = structuredClone(index);
  const mapped = data.groups.flatMap((group) => group.items
    .filter((item) => item.funding.includes(tptAward.title))
    .map((item) => ({ group: group.id, item })));
  assert.deepEqual(mapped.map(({ group, item }) => group + "/" + item.slug), ["topics/healthcare-biomechanics"], message);
  const healthcare = mapped[0].item;
  assert.equal(count(healthcare.funding, tptAward.title), 1, message);
  assert.equal(healthcare.funding.shift(), tptAward.title, message);
  assert.equal(healthcare.summary, healthcareSummary, message);
  healthcare.summary = previousHealthcareSummary;
  return data;
}

export const tptFundingRow = '<li><h3 class="funding-lead">Co-PI, ' + escape(tptAward.sponsor) + ' &middot; ' + tptAward.period + ' &middot; ' + tptAward.amount + '</h3><ul><li>' + tptAward.title + '</li><li>' + tptAward.details + '</li></ul></li>';
const tptBrowseRow = '<li><h3><a href="/cv/">' + tptAward.title + '</a></h3><p class="small">' + escape(tptAward.sponsor) + ' &middot; Co-PI &middot; ' + tptAward.period + '</p><p class="small research-browse-start">Starts March 2027 (scheduled start).</p></li>';
const partnerList = (items) => '<h3>Funding Partners</h3><ul class="partner-list">' + items.map((item) => '<li>' + escape(item) + '</li>').join("") + '</ul>';
function replaceExact(html, fragment, previous = "") {
  assert.equal(html.split(fragment).length - 1, 1, message + ": rendered fragment");
  return html.replace(fragment, previous);
}

export function beforeTptHtml(html, route) {
  if (route === "/") html = replaceExact(html, partnerList(tptPartners), partnerList(previousPartners));
  if (route === "/cv/") {
    assert.equal(html.split(tptFundingRow).length - 1, 1, message + ": unique rendered funding row");
    html = replaceExact(html, '<ul class="funding-list">' + tptFundingRow, '<ul class="funding-list">');
    html = replaceExact(html, '<p>' + fundingSummary + '</p>', '<p>' + previousFundingSummary + '</p>');
  }
  if (route === "/research/browse/topics/healthcare-biomechanics/") {
    if (html.includes("<head>")) {
      for (const attribute of ['name="description"', 'property="og:description"']) {
        const meta = (summary) => `<meta ${attribute} content="${summary}">`;
        html = replaceExact(html, meta(healthcareSummary), meta(previousHealthcareSummary));
      }
    }
    assert.equal(html.split(tptBrowseRow).length - 1, 1, message + ": unique rendered healthcare funding row");
    html = replaceExact(html, '<p class="lead">' + healthcareSummary + '</p>', '<p class="lead">' + previousHealthcareSummary + '</p>');
    html = replaceExact(html, '<h2>Funded Research</h2><ul class="research-browse-list">' + tptBrowseRow, '<h2>Funded Research</h2><ul class="research-browse-list">');
  }
  return html;
}
