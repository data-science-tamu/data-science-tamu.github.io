import assert from "node:assert/strict";
import { escape, imageRenderer } from "../src/helpers.mjs";
import { researchRenderers } from "../src/research-projects.mjs";

export const criderProject = {
  id: "crider-seamer",
  title: "Anticipating Can Seamer Stoppages (Crider Foods)",
  prefix: {
    text: "Representative photo: Automatic Can Seamer by Maxzimum101 (cropped and resized), CC BY-SA 4.0.",
    html: 'Representative photo: <a href="https://commons.wikimedia.org/wiki/File:Automatic_Can_Seamer.jpg">Automatic Can Seamer</a> by Maxzimum101 (cropped and resized), <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.',
  },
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
export const criderRoutes = [
  "/research/",
  "/research/ai-for-systems/",
  "/research/browse/topics/smart-manufacturing/",
  "/research/browse/problems/prognostics/",
];
const message = "Exact approved Crider addition";
const count = (values, id) => values.filter((value) => value === id).length;

// Validate the complete addition before reversing only its appended records.
export function beforeCrider(lab) {
  const data = structuredClone(lab), id = criderProject.id;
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
  const data = structuredClone(index), id = criderProject.id;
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
export const criderArticle = () => researchRenderers(
  imageRenderer(new URL("../public/", import.meta.url).pathname), new Map(), new Map(),
).project(criderProject);

// Historical HTML hashes retain every byte except these exact new fragments.
export function beforeCriderHtml(html, route) {
  if (!criderRoutes.includes(route)) return html;
  const article = criderArticle();
  assert.equal(html.split(article).length - 1, 1, message + ": rendered article");
  html = html.replace(article, "");
  if (route === "/research/") {
    const link = '<a href="#crider-seamer"><span class="project-number">09</span> <span class="project-title">' + escape(criderProject.title) + '</span></a>';
    assert.equal(html.split(link).length - 1, 1, message + ": appended index link");
    html = html.replace(link, "");
  }
  return html;
}
