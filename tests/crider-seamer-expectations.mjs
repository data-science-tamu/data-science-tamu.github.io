import assert from "node:assert/strict";
import { escape, imageRenderer } from "../src/helpers.mjs";
import { researchRenderers } from "../src/research-projects.mjs";
import { beforeTpt, beforeTptIndex, beforeTptHtml } from "./tpt-funding-expectations.mjs";

export const criderProject = {
  id: "crider-seamer",
  title: "Operational Failure Prediction in Smart Manufacturing Using Vibration Data (Crider Foods)",
  paragraphs: [
    {
      text: "Goal: Give operators early warning of unexpected can seamer stoppages.",
      html: "Goal: Give operators early warning of unexpected can seamer stoppages.",
      label: "Goal:",
    },
    {
      text: "Method: A Transformer trained on vibration changes aligned with historical stops estimates the current machine state from live vibration signals.",
      html: "Method: A Transformer trained on vibration changes aligned with historical stops estimates the current machine state from live vibration signals.",
      label: "Method:",
    },
  ],
  image: "/assets/images/crider-seamer.png",
  alt: "Can seamer monitoring workflow with vibration spectrograms, CNN features and Transformer probabilities for Running, Starved and Down.",
};
export const criderOverviewProject = {
  ...criderProject,
  paragraphs: [
    ["Motivation.", "Motivation. In high-speed food manufacturing, unexpected stoppages of automatic can seamers can disrupt entire production lines, resulting in substantial productivity losses and downtime costs. Early identification of impending operational failures is therefore critical to maintaining production efficiency."],
    ["Objective.", "Objective. This project aims to develop a real-time predictive monitoring system that anticipates unexpected machine stoppages using multichannel vibration data, enabling operators to take preventive action before production is interrupted."],
    ["Challenges.", "Challenges. One fundamental challenge is the lack of accurately labeled failure precursors. While existing production logs record when machines stop, they do not capture when abnormal vibration patterns first emerge. Furthermore, distinguishing failure-related vibration changes from normal fluctuations in operating speed and material supply is particularly challenging."],
    ["Tasks.", "Tasks. We developed a data-driven labeling framework that aligns historical production logs with statistically detected changes in vibration signals. Using these labels, we designed a CNN–Transformer architecture that extracts time-frequency features from multichannel vibration spectrograms and learns the temporal evolution of machine operating conditions through self-attention."],
    ["Results.", "Results. We developed and field-tested a real-time monitoring system that continuously estimates machine operating conditions using vibration signals alone. Field observations demonstrated the feasibility of identifying abnormal operating patterns before recorded machine stoppages, providing a foundation for predictive intervention and downtime reduction in industrial manufacturing."],
  ].map(([label, text]) => ({ text, html: text, label })),
};
export const criderRoutes = [
  "/research/",
  "/research/ai-for-systems/",
  "/research/browse/topics/smart-manufacturing/",
  "/research/browse/problems/prognostics/",
];
const message = "Exact approved Crider addition";
const count = (values, id) => values.filter((value) => value === id).length;

// Only the exact approved overview can become the original two-field fixture.
export function beforeCriderOverview(lab) {
  const data = structuredClone(lab);
  const projects = data.projects.filter((project) => project.id === criderProject.id);
  assert.equal(projects.length, 1, message + ": overview project");
  assert.deepEqual(projects[0].paragraphs, criderOverviewProject.paragraphs, message + ": overview paragraphs");
  projects[0].paragraphs = structuredClone(criderProject.paragraphs);
  return data;
}

// Validate the complete addition before reversing only its appended records.
export function beforeCrider(lab) {
  const data = beforeCriderOverview(beforeTpt(lab)), id = criderProject.id;
  assert.equal(data.projects.filter((project) => project.id === id).length, 1, message);
  assert.deepEqual(data.projects.at(-1), criderProject, message);
  assert.deepEqual(data.research.areas.filter((area) => area.projects.includes(id)).map((area) => area.slug), ["ai-for-systems"], message);
  const systems = data.research.areas.find((area) => area.slug === "ai-for-systems");
  assert.equal(count(systems.projects, id), 1, message);
  assert.equal(systems.projects.pop(), id, message);
  data.projects.pop();
  return data;
}
export function beforeCriderIndex(index) {
  const data = beforeTptIndex(index), id = criderProject.id;
  const mapped = data.groups.flatMap((group) => group.items.filter((item) => item.projects.includes(id)).map((item) => ({ group: group.id, item })));
  assert.deepEqual(mapped.map(({ group, item }) => group + "/" + item.slug), ["topics/smart-manufacturing", "problems/prognostics"], message);
  for (const { item } of mapped) {
    assert.equal(count(item.projects, id), 1, message);
    assert.equal(item.projects.pop(), id, message);
  }
  return data;
}
export function beforeCriderRaw(raw) {
  const data = JSON.parse(raw);
  assert.equal(raw, JSON.stringify(data, null, 2) + "\n", "Canonical JSON formatting remains exact");
  return JSON.stringify(beforeCrider(data), null, 2) + "\n";
}
export const criderArticle = (project = criderOverviewProject) => researchRenderers(
  imageRenderer(new URL("../public/", import.meta.url).pathname), new Map(), new Map(),
).project(project);

export function beforeCriderOverviewHtml(html, route) {
  if (!criderRoutes.includes(route)) return html;
  const article = criderArticle();
  assert.equal(html.split(article).length - 1, 1, message + ": rendered overview");
  return html.replace(article, criderArticle(criderProject));
}

// Historical HTML hashes retain every byte except these exact new fragments.
export function beforeCriderHtml(html, route) {
  html = beforeCriderOverviewHtml(beforeTptHtml(html, route), route);
  if (!criderRoutes.includes(route)) return html;
  const article = criderArticle(criderProject);
  assert.equal(html.split(article).length - 1, 1, message + ": rendered article");
  html = html.replace(article, "");
  if (route === "/research/") {
    const link = '<a href="#crider-seamer"><span class="project-number">09</span> <span class="project-title">' + escape(criderProject.title) + '</span></a>';
    assert.equal(html.split(link).length - 1, 1, message + ": appended index link");
    html = html.replace(link, "");
  }
  return html;
}
