import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { escape, imageRenderer } from "../src/helpers.mjs";
import { researchRenderers } from "../src/research-projects.mjs";

export const liftVitalProject = {
  id: "lift-vital",
  title: "Virtual Qualification of Additively Manufactured Metal Parts Using In-Process Optical Tomography",
  paragraphs: [
    "Motivation. Conventional qualification of additively manufactured metal parts relies heavily on destructive mechanical testing to verify that parts meet performance requirements. Repeatedly manufacturing and testing specimens across new builds and production sites introduces substantial costs and delays, limiting the broader industrial adoption of metal additive manufacturing.",
    "Objective. This project aims to develop a virtual qualification framework that leverages in-process optical tomography (OT) images to predict the probability distributions of mechanical properties for individual parts manufactured through laser powder bed fusion. The ultimate goal is to significantly reduce the number and cost of physical tests required for qualification.",
    "Challenges. Even parts manufactured using the same design and machine type can exhibit considerable variations in mechanical properties across production sites, across builds, and among parts within a single build. While in-process monitoring generates rich layer-by-layer imaging data, historical datasets from different projects are often small, with sparse mechanical test results. Learning transferable relationships between process observations and mechanical properties from these heterogeneous datasets presents a fundamental challenge.",
    "Tasks. We developed a multi-source learning framework that integrates layer-by-layer OT images with limited mechanical testing data from multiple projects and production sites. Specifically, we developed an aligned Gaussian process model that learns shared relationships between process characteristics and mechanical properties while accounting for systematic differences across datasets and quantifying predictive uncertainty.",
    "Results. The resulting framework predicts part-specific probability distributions of tensile strength and ductility for new builds. These distributions enable probabilistic assessments of whether individual parts meet specified mechanical property requirements, providing a foundation for virtual qualification with significantly reduced reliance on destructive testing.",
  ].map((text) => ({ text, html: text, label: text.slice(0, text.indexOf(".") + 1) })),
  image: "/assets/images/lift-vital.png",
  alt: "Layer-by-layer optical tomography images and sparse mechanical tests from past projects inform predictions of tensile strength and ductility for each part in a new build.",
};
export const liftVitalRoutes = [
  "/research/",
  "/research/ai-for-processes/",
  "/research/browse/topics/advanced-manufacturing/",
  "/research/browse/problems/virtual-testing-qualification/",
];
const message = "Exact approved LIFT VITAL addition";
const count = (values, id) => values.filter((value) => value === id).length;
const processProjects = ["nanosensor-monitoring", "robust-design", "functional-data-calibration", "water-sensing"];

// Test-only removal validates the complete appended record and sole direction first.
export function beforeLiftVital(lab) {
  const data = structuredClone(lab), id = liftVitalProject.id;
  assert.equal(data.projects.filter((project) => project.id === id).length, 1, message);
  assert.deepEqual(data.projects.at(-1), liftVitalProject, message);
  assert.deepEqual(data.research.areas.filter((area) => area.projects.includes(id)).map((area) => area.slug), ["ai-for-processes"], message);
  const processes = data.research.areas.find((area) => area.slug === "ai-for-processes");
  assert.deepEqual(processes.projects, [...processProjects, id], message);
  assert.equal(processes.projects.pop(), id, message);
  data.projects.pop();
  return data;
}
export function beforeLiftVitalIndex(index) {
  const data = structuredClone(index), id = liftVitalProject.id;
  const mapped = data.groups.flatMap((group) => group.items.filter((item) => item.projects.includes(id)).map((item) => ({ group: group.id, item })));
  assert.deepEqual(mapped.map(({ group, item }) => group + "/" + item.slug), ["topics/advanced-manufacturing", "problems/virtual-testing-qualification"], message);
  for (const { group, item } of mapped) {
    assert.deepEqual(item.projects, [...(group === "topics" ? processProjects : []), id], message);
    assert.equal(count(item.projects, id), 1, message);
    assert.equal(item.projects.pop(), id, message);
  }
  return data;
}
export function beforeLiftVitalRaw(raw) {
  const data = JSON.parse(raw);
  assert.equal(raw, JSON.stringify(data, null, 2) + "\n", "Canonical JSON formatting remains exact");
  return JSON.stringify(beforeLiftVital(data), null, 2) + "\n";
}
export const liftVitalArticle = () => researchRenderers(
  imageRenderer(new URL("../public/", import.meta.url).pathname), new Map(), new Map(),
).project(liftVitalProject);
export const liftVitalIndexLink = '<a href="#lift-vital"><span class="project-number">10</span> <span class="project-title">' + escape(liftVitalProject.title) + '</span></a>';

// Preserve every historical HTML byte outside the exact approved article/index link.
export function beforeLiftVitalHtml(html, route) {
  if (!liftVitalRoutes.includes(route)) {
    assert.doesNotMatch(html, /(?:id="lift-vital"|href="#lift-vital"|src="\/assets\/images\/lift-vital\.png")/, message + ": unauthorized route");
    return html;
  }
  const article = liftVitalArticle();
  assert.equal(html.split('id="lift-vital"').length - 1, 1, message + ": unique article");
  assert.equal(html.split(article).length - 1, 1, message + ": rendered article");
  if (route === "/research/browse/problems/virtual-testing-qualification/") {
    // This formerly project-free page gains the shared section and viewer automatically.
    const section = '<section class="research-browse-section research-browse-projects"><h2>Research Projects</h2>' + article + '</section>';
    assert.equal(html.split(section).length - 1, 1, message + ": new project section");
    html = html.replace(section, "");
    if (html.includes('</main>')) {
      const viewers = [...html.matchAll(/<dialog\b[^>]*id="figure-viewer"[\s\S]*?<\/dialog>/g)];
      assert.equal(viewers.length, 1, message + ": new shared viewer");
      assert.equal(createHash("sha256").update(viewers[0][0]).digest("hex"), "fe352ae31533310d42ab8b0d5269c652464ba06124ee6f4c6a6226c07a08d307", message + ": unchanged shared viewer");
      html = html.replace(viewers[0][0], "");
    }
  } else html = html.replace(article, "");
  if (route === "/research/") {
    assert.equal(html.split(liftVitalIndexLink).length - 1, 1, message + ": appended index link");
    html = html.replace(liftVitalIndexLink, "");
  }
  assert.doesNotMatch(html, /(?:id="lift-vital"|href="#lift-vital"|src="\/assets\/images\/lift-vital\.png")/, message + ": extra rendered addition");
  return html;
}
