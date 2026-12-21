# Codebase Guide

Use a comma followed by one space between fields in the shared footer and CV grant headings in [`src/templates.mjs`](../src/templates.mjs) and in Research funding summaries in [`src/research-index.mjs`](../src/research-index.mjs). Keep separators in the renderers, not in the underlying records.

For a new award, match its exact title in the relevant `funding` array in [the research index](../content/research-index.json) to the record in [lab content](../content/lab.json). The Healthcare & Biomechanics page uses this reference for the TPT award. The home partner list is separate. Count each project total once, not the additional shares in amount labels. See [source provenance](../docs/source-provenance.md) and the [CV manifest](../content/cv-current.json).

The HTML CV's `fundingItem` renderer in [`src/templates.mjs`](../src/templates.mjs) reads the faculty role from [`content/lab.json`](../content/lab.json), not the collaborator notes. Each grant is a top-level bullet with a bold black role-first heading at body size. Its title and optional collaborator notes are distinct nested bullets. Funding-specific styles live in [`public/assets/site.css`](../public/assets/site.css).

The 2026 IJOC recognition uses the shared faculty awards list and the News image array in `content/lab.json`. Its certificate PDF and rendered PNG live in `public/assets/documents/` and `public/assets/images/`, respectively; `tests/ijoc-expectations.mjs` isolates those additions for historical snapshot checks.

## Ownership and Reading Order

This independent repository owns only the Data Science Lab website. Follow root `AGENTS.md`; the parent owns independent final QA, commits, GitHub settings, integration and deployment. No shared runtime/profile or AI-Research-Assistant dependency belongs in this project.

Read `README.md` for commands/editing, `docs/source-provenance.md` for source integrity and discrepancies, then `content/site.json`, `content/lab.json`, `scripts/build.mjs`, `src/helpers.mjs` and `src/templates.mjs`.

## Build Path

`npm run build` runs `scripts/build.mjs`. It resolves all paths relative to the repository, loads explicit metadata and maintained content, validates required config and inline rich text, reads actual image dimensions, and renders all pages through the shared layout. Rendering happens before existing output is replaced, so invalid config/content does not destroy the last valid build. Assets are copied only from `public/` into a temporary `.local/build-output` directory; successful output replaces `dist/`. This is a deterministic local build, not a Google Sites importer.

`src/helpers.mjs` owns HTML escaping, publication fragment IDs, required config validation, the small inline-markup allowlist, JPEG/PNG dimension parsing and the image-rendering closure. `src/templates.mjs` owns page composition and layout; the Research Structure section describes the shared research-content renderer. `createPages` accepts the build-validated optional original-figure map as its fourth argument and returns explicit route/title/description/body records, and `layout` wraps each body with the common document head, skip link, brand, primary navigation and footer. The faculty footer name is supplied from maintained content.

## Content Boundaries

- `content/site.json`: title, canonical origin, affiliation/contact/profile settings and CV path. No implicit environment-based metadata fallback.
- `content/lab.json`: faculty records, current/past people and education, research area intros/selections, a shared project catalog, news and publications.
- Research area `projects` arrays contain catalog IDs, not duplicate project facts. Main research renders all eight; systems renders preventive-maintenance, failure-prognostics and fault-diagnosis; processes renders nanosensor-monitoring, robust-design, functional-data-calibration and water-sensing; physics-informed AI renders bone-elastic-properties.
- Publications are canonical structured records with ordered/annotated authors, venue, status, year and optional complete bibliography/DOI fields. `src/publications.mjs` owns authors/metadata, DOI-first primary links, the order/count-based presentation map and research citations/inline references. Storage `p.id` and citation `recordId` are stable identities, not journal display numbers. J15 preserves J15-review as a legacy fragment alias; no source fact or fixture is renumbered.
- `content/cv-current.json`: maintained current PDF hash/size and provenance, separate from immutable original capture provenance. Parent replaces the verified PDF and updates only this artifact manifest.
- `content/figure-originals.json`: explicit larger-source counterparts with dimensions, SHA-256 and acquisition provenance. `src/figure-originals.mjs` validates this catalog before output replacement. All original captures remain unchanged; on-demand larger assets live under `public/assets/images/originals/`.
- `content/source/`: immutable nine-page captures/manifest, never consumed by the production generator and never copied to `dist/`. Tests consume them for fidelity.
- `public/`: captured images/PDF, local licensed fonts, CSS/JS and favicon. All 25 captured original image files are retained.

News flows from `content/lab.json` through `src/templates.mjs`: `/news/` renders
every record in maintained order, while home renders the first three. The approved
Tatthapong QSR item is a content-only prepend; `tests/tatthapong-qsr-news.test.mjs`
guards its public wording/link, presentation date, future tense, historical news and
capture preservation, and both render paths. See [provenance](../docs/source-provenance.md#tatthapong-qsr-finalist-news-2026-10-27).

The QSR webinar is a content-only second record dated `2026.10.21`, leaving the
finalist first and all 15 prior records exact (16 total). Its ordinary recording
and local PDF links appear on home and News; only News renders the flyer followed
by the owner-identified acknowledgement photo using existing image links/native
dimensions. The shared copy uses a descriptive ordinary link to
`/news/#news-2026-10-21` from both routes, without assuming images are present
on home. `tests/qsr-webinar-news.test.mjs` covers exact facts/links/order,
both render paths, no embeds, asset hashes/dimensions and rejected mutations.
`tests/fixtures/qsr-webinar-before.json` preserves prior News plus the non-News
lab-data hash without requiring ignored evidence at test runtime. The official
flyer overrides the incorrect YouTube display title; see
[webinar provenance](../docs/source-provenance.md#qsr-webinar-news-2026-11-06).
Worker evidence stays in `.local/qsr-webinar/worker-*`; browser QA/release
remain parent-owned. No template, CSS, JavaScript or CV changes belong here.

The shared `newsDate` renderer emits existing `time` markup for `YYYY.MM.DD` and
a plain `span.news-date` for literal `YYYY`; CSS shares all existing date styles.
`_comment` is an inert JSON author note and never supplies text, attributes or
render configuration. Rich HTML still rejects comments and date tags. The owner
corrected the ISEN second-place record to visible `2025`, moving only that record
between October 27 and September 19, 2025. Its exact day stays in `_comment`.
`tests/news-expectations.mjs` validates the correction before normalizing only it
to its original migration date/position for unchanged baseline hashes/order.
`tests/news-date.test.mjs` covers the 16-record inventory, rejected mutations,
legacy order, both render paths/formats, hidden notes and shared CSS. The source
paragraph guard permits only this date correction and retains its full count.
See [correction provenance](../docs/source-provenance.md#tatthapong-isen-presentation-year-correction-2026-10-29).
The parent owns the separate CV source edit/build and verified PDF/manifest sync,
independent desktop/mobile/accessibility/console QA and publication. Worker
evidence stays under `.local/presentation-year/worker-*`.

## Browser Behavior

`public/assets/site.css` owns the shared academic type and layout system: a white canvas, local DM Sans, charcoal text, neutral rules and restrained maroon links. Central rem tokens define body text (1.0625rem), small text (0.9375rem), project headings (1.3125rem), section headings (1.625rem) and page titles (2.125rem, 1.8125rem on mobile). The same hierarchy applies to home, people, research, publications, news and CV; inputs use 1rem. Compact sections put headings above content rather than in a wide empty gutter. The home portrait is 11.25rem wide on desktop; only portrait display may crop an image.

`src/research-projects.mjs` owns shared scientific-figure/project markup; `src/templates.mjs` owns the shared `figureViewer` dialog. Research projects render complete text first, followed by a full-width figure; overview figures also use the wide canvas. `.scientific-figure img` preserves native aspect ratio, has no height cap and never enlarges a small source beyond its natural width. `imageRenderer` emits the decoded file width as `--image-width`; the scientific-image rule uses it with the HTML dimensions to reserve space before lazy image data arrives, avoiding zero-area links and scroll jumps. The 80rem container leaves room for dense inline figures, while prose uses a 76ch reading measure. Each figure remains an original image link without JavaScript; the viewer follows that link's `href`, not a separately inferred asset path. Source and image-integrity contracts remain in [source provenance](../docs/source-provenance.md).

`public/assets/site.js` enhances mobile navigation, publication search/year/type filtering and scientific-figure reading. Menu expansion uses `aria-expanded`/`aria-controls`, supports Escape and restores focus. CSS and JavaScript both use the 800px mobile breakpoint. With JS disabled, navigation stays visible at every width. Filters start hidden, appear only after initialization, update a live result count, hide empty groups and offer reset/empty-state recovery. Every publication, including both working papers, is in the original HTML regardless of JS. Four category jump links and the existing type filter support journal/review/working/conference; print restores every filtered record/group. Advisee underlines and corresponding-author stars carry accessible text labels.

Research pages contain one hidden native dialog, outside substantive main content. Where `showModal` is supported, ordinary figure clicks open it at original 100% resolution; Fit gives an overview and 200% magnifies without creating detail. The focusable `.figure-scroll` region uses actual image layout width, not transforms or centered overflow, so native scrolling and arrow keys can reach every corner. The dialog preserves a minimum image area and allows its own controls to scroll on short screens or with large user text. The dialog has scale controls, a Close button, a named title, loading/error status and an original-file link. Modified, new-tab and download clicks retain normal link behavior. Native Escape cancellation and Close restore focus, prior body overflow and pre-modal page scroll. Stale image events cannot change a later figure, and load failure leaves a recovery link and disabled scale controls. Unsupported dialogs leave direct links intact; no enhancement buttons are exposed without JavaScript.

Print styles retain recruitment/contact paragraphs, complete project text and figures, and every publication even after filtering. Only navigation, filtering controls and the viewer are omitted. There is no decorative entry animation; reduced-motion and visible-focus rules remain supported. Behavior ownership and parent-only browser/release gates are defined by [AGENTS.md](../AGENTS.md).

The CV page deliberately avoids embedded viewers: direct open/download links are reliable, local and usable without JS. The worker preserves existing PDF bytes; parent verification/rebuild remains pending. Tests compare the served PDF to `content/cv-current.json`, permitting a reviewed replacement without changing original capture provenance.

## Routes and Verification

The generator renders `/`, `/people/`, `/cv/`, `/research/`, its three source-compatible subroutes, `/news/` and `/publication/`, plus `404.html`. It generates crawler files with the configured canonical origin and includes a favicon and `.nojekyll`.

`tests/site.test.mjs` uses Node built-ins and executes the real generator. It covers semantic structure, headings/descriptions, captured publication IDs/metadata and substantive paragraphs, all local URLs/fragments/assets, people/degrees/news/projects/image coverage, the maintained current PDF bytes/hash, required-config failure, output isolation, maintained title reuse and deterministic rebuilds. Original paragraph/hash baselines remain unchanged. Explicit public CV fixtures document only approved citation exceptions; current metadata is independently checked. Child build diagnostics use temporary file descriptors so restricted pipe capture cannot conceal a failure.

`scripts/serve.mjs` serves `dist/` only on loopback, handles MIME types, redirects directory URLs to trailing-slash routes, provides the local 404 and rejects path escape. It does not watch files or expose provenance. `npm run dev` builds first and starts that server.

## Research Structure

The editing and interaction contract is [Research presentation](../docs/research-presentation.md).
`content/lab.json` owns explicit paragraph labels, collaborator kinds, citation
`recordId` values and nested notes. `src/research-content.mjs` renders these once
for all project routes and selected citations, plus h3/list overview groups.
Project-level `relatedIds` is removed rather than maintained as overlapping state.

`createPages` constructs one `publicationPresentation` map and uses its records
for both the publication listing and every research citation. Journal `displayId`
counts down in maintained listing order; all hrefs still use stable IDs.
`publicationCitation` requires the stable record ID and explicit mapped context.
`publicationReferences` handles only bracketed reference groups in maintained
research HTML text, leaving attributes/prose intact and avoiding nested links.
Legacy J15* resolves via its existing alias; unmatched source-only C5 stays plain.
See the [presentation contract](../docs/research-presentation.md#publication-presentation).
CSS owns body-size ink notes with a thin maroon rule and separate project-number
(nonshrinking/nowrap) and project-title (bounded/wrapping) spans. No client JS,
navigation, viewer, scientific assets, public metadata or source facts change.

`research.theme.title` supplies the overview's single H1:
"Domain-informed Statistical Machine learning and modeling with Uncertainty Quantification".
No generic page heading or competing integration H2 remains. `research.theme`
also owns the unchanged integration explanation and three-concept textual counterpart. The figure
marked `placement: "theme"` moves above directions on the landing page; the shared
scientific-figure renderer retains original-size reading and no-JS source links.

`src/templates.mjs` shares `researchDisclosure` between header and home primary
action: one Research link with an adjacent semantic icon-only down-chevron toggle
named `Open research menu`, without a visible Directions label or diagonal arrow.
`researchLinks` supplies Overview first and the three unchanged direction links
to the disclosure and existing direction-page subnav. Exact-route matching alone
marks Overview current. `layout(site, page, facultyName, researchAreas)` receives maintained areas
from `scripts/build.mjs` for every route and 404. `public/assets/site.js` enhances
normal links/list markup using `data-research-toggle` and
`data-research-directions`; `.research-enhanced` scopes dropdown positioning.
The header toggle inherits nav type and has no separate box/border/divider.
The compact home link and chevron have a contiguous same-color maroon fill,
shared hover treatment and visible keyboard focus. The production JS is unchanged.
No-JS exposes links, not dead controls. Mobile lists stay in-flow; print hides
directions/toggles. The footer and non-research page bodies are unaffected.

`tests/research-content.test.mjs` checks explicit rendering and fail-closed metadata;
`tests/research-structure.test.mjs` covers data reuse, figure ordering, semantic
hierarchy, exact H1, icon-only controls, four-link order/current state and exact
paragraph preservation via a compact hash fixture;
`tests/research-navigation.test.mjs` executes real navigation handlers in a DOM
double with Overview plus three directions for hover, toggle, focus, Escape, outside clicks, viewport and outer-nav
state. Parent still owns real-browser gates. Worker evidence lives under
`.local/research-structure/` and `.local/research-menu/result.md`, never in the deployed artifact.
`tests/restrained-polish.test.mjs` also guards the integrated chevron's compact
hit target, borderless header, matching home colors/hover and print fallback.

## Deployment Boundary

`.github/workflows/pages.yml` tests and builds on push/PR. Artifact upload and dependent Pages deployment are restricted to non-PR main events. The upload path is `dist`, never the checkout root. Parent must configure Pages and verify the external result; a successful local test is not a deployed website.

`.local/` is ignored worker evidence: startup verification, extraction/audit scripts/results, browser screenshots, reports and temporary PDF-reading packages. None is required for the portable build or deployed artifact. `plan.md`, `todo.md` and `history.md` track implementation versus parent-only remaining gates.

## Review Regression Coverage

- tests/academic-readability.test.mjs checks the shared type tokens, natural title, heading hierarchy, neutral surfaces, wide native figures, complete text before figures, hidden shared dialog, direct no-JS figure links, mobile breakpoint, form scale and substantive print output. These are source/template contracts, not measured browser layout.
- tests/figure-viewer.test.mjs executes the real client script in a small DOM platform double, checking original-size opening, Fit/200% behavior, resize, native cancellation, focus wrapping/restoration, body/page scroll restoration, modified-click fallback, unsupported/failed dialogs, load recovery and stale image events. It does not substitute for the parent's real browser and assistive-technology QA.
- tests/source-baseline.mjs owns immutable source ID/fragment/date coverage while allowing approved promotion and new maintained entries.
- tests/cv-publication-sync.test.mjs and tests/cv-expectations.mjs cover all 25 approved public records, complete fields, author annotations, working/no-JS/print support, canonical research reuse, legacy anchors, and mutation rejection for omitted records, wrong author order/DOI, missing journal venue or reclassified Manufacturing Letters. Public-only fixtures are in tests/fixtures/.
- tests/publication-presentation.test.mjs verifies journal display numbering, same-paper citation/inline links, insertion/reordering without mutation, explicit presentation context, title-only external links, real visible-label search, unchanged notes and project-index CSS. Native-browser layout/enlarged-text QA and independent review remain parent-owned; worker results are in .local/publication-presentation/result.md, outside the parent's qa directory.
- tests/review-regressions.test.mjs checks incomplete HTML rejection, publication type/ID guards, non-destructive content growth, and the source-confirmed J9 year.
- src/helpers.mjs validatePublications is the build-time publication guard used before rendering by scripts/build.mjs.
- docs/validation.md and history.md record verified gates; plan.md and todo.md track only remaining release work.

- `tests/figure-originals.test.mjs` verifies catalog integrity, rejects invalid mappings/assets, and checks every figure uses the verified original only for opening, not initial inline download.
- Local comparison scope, server links and non-destructive rollback are in [academic preview](../docs/academic-preview.md).

### Restrained Academic Polish

The small follow-up is CSS-only at runtime: main-navigation state borders, a
home-only first Research action, an outline on .faculty-portrait > img, and
h1/brand tracking. Scientific image selectors and all JS/HTML are unchanged.
The home action has a print override at matching hover specificity so printing
without backgrounds keeps black readable text. tests/restrained-polish.test.mjs
guards scoping, sizes, frame geometry, focus, print and absence of decorative
background/motion effects. See ../docs/academic-preview.md for comparison/recovery.
Academic/polish implementation, reviews and owner-approved publication are complete.
See [verified release evidence](../docs/validation.md) and
[recovery procedure](../docs/academic-preview.md); planning and consideration-only
items remain in ../plan.md and ../todo.md.

## INFORMS 2026 Lab Photo

`content/lab.json` owns the ordered `people.photos` records; the 2026
San Francisco photo follows the unchanged 2024 and 2025 entries. Its unchanged
owner-supplied JPEG is `public/assets/images/informs-2026-san-francisco.jpg`.
The existing `src/templates.mjs` and `src/helpers.mjs` render the
`/people/` gallery without template, CSS or JavaScript changes.
`tests/informs-lab-photo.test.mjs` covers exact content, preservation,
native dimensions/hash and semantic figures/captions/alt text.
See [photo provenance](../docs/source-provenance.md#informs-2026-lab-photo).


## CV, News and People Refresh

- Maintained facts and source-backed links live in `content/lab.json`; CV-only `faculty.experience`, `faculty.funding` and `faculty.service` are rendered by `src/templates.mjs`. Funding strings distinguish project totals from TAMU portions and individual shares. The complete owner-supplied PDF remains at its existing URL.
- People student `links` and `highlights` are ordinary local-rendered content. `people.undergraduates` is separate from past members; degree-date conflicts are not silently reconciled against LinkedIn.
- Lab photos remain the ordered `people.photos` list. `src/templates.mjs` emits semantic figures in a focusable `data-photo-track`; `public/assets/site.css` supplies native horizontal scroll/snap, single-card mobile layout and full print output. `public/assets/site.js` progressively enables previous/next, count, keyboard and reduced-motion-aware scrolling. No carousel library, autoplay or dependency is used.
- `tests/people-gallery.test.mjs` exercises optional render fields and production gallery event handlers with controlled geometry. Parent browser QA separately exercises real layout, touch scrolling, accessibility, no-JavaScript and print behavior.
- Photo, grant, CV and per-News sources and unresolved historical discrepancies are documented in `docs/cv-news-refresh.md` and `docs/source-provenance.md`; the full scientific/Research presentation is outside this change.


## QSR Council Election News

The owner-confirmed council announcement is one maintained `content/lab.json` News record. Its year-only date deliberately uses the existing semantic-date renderer without claiming an election day. Role/term provenance is in `docs/source-provenance.md`; regression tests must validate the exact new record before excluding only that record from historical comparisons. The existing shared News renderer displays it on News and in Home's three latest entries. No new UI, assets or runtime behavior are introduced.

## QSR News Photos

Three owner-supplied original JPEGs are attached through the existing `news[].images` arrays in `content/lab.json`: `qsr-2026-student-paper-finalists.jpg` for 2026.11.01, `qsr-2026-council-election.jpg` for 2026, and `qsr-2026-webinar-speakers.jpg` after the existing acknowledgement for 2026.10.21. They live under `public/assets/images/`. The existing News renderer supplies responsive inline photos, descriptive alt text and direct original-image links; Home remains text-only. No template, style or JavaScript changes are needed. Source mappings and hashes are in [source provenance](../docs/source-provenance.md); parent browser/source-preservation evidence is recorded in [validation](../docs/validation.md).

## News Evidence And Chronology

News source links and presentation tense live in `content/lab.json`; shared award links feed Home and CV from `faculty.awards`. Use accessible issuer/university/organizer records that support the linked claim, not the owner's personal announcements. A paper-title DOI identifies the paper but does not establish an award or press feature. Organization-owned announcements are distinct from personal posts; retain the expressly requested QSR Spotlight. See `docs/news-source-corrections.md` for this audit and retrieval limits.

`people.photos` is maintained newest-first; templates and the existing horizontal gallery use this canonical order without runtime date inference. Preserve each source/caption pair and original image bytes. Exact approved corrections are recorded in the correction fixture/helper and checked before earlier historical baselines are restored; historical fixtures must not be rewritten merely to make changes pass.

Montague uses the owner-selected CTE destination in both News and the shared Home/CV award. The two current after-values in `tests/fixtures/news-source-corrections.json` track that selection without changing historical before-values or hashes. See [source decisions and retrieval limits](../docs/news-source-corrections.md#owner-selected-montague-destination).

## Research Topic Navigation

The owner-approved navigation is documented in [research-menu-preview](../docs/research-menu-preview.md). It adds `content/research-index.json`, resolved against canonical `content/lab.json` by `src/research-index.mjs`, to generate `/research/browse/{group}/{slug}/` pages. The header only receives the new groups via `src/templates.mjs`; `scripts/build.mjs` includes the new pages and scoped `src/research-index.css` in output. Existing Research/hero bodies, source records, public assets and older previews remain unchanged. `tests/research-index.test.mjs` and the build checks in `tests/site.test.mjs` cover this contract. The owner authorized publication and explicitly confirmed W1 membership in Healthcare & Biomechanics and Inverse Problems & Calibration. These are author-confirmed categories, not a new grant-to-paper attribution model. Release verification is tracked in plan.md and docs/validation.md.

### Shared Research Rendering

The `lift-vital` project follows the same five labeled fields and shared rendering. It is appended in `lab.projects` and the `ai-for-processes` project list, and only the `topics/advanced-manufacturing` and `problems/virtual-testing-qualification` project lists in `content/research-index.json`. Research's index and article follow automatically; Virtual Testing also gains the shared project section and viewer. The [source record](../docs/source-provenance.md#lift-vital-optical-tomography--2026-12-17) records the approved PNG checksum. `tests/lift-vital.test.mjs` verifies exact content, memberships and all four routes; `tests/lift-vital-expectations.mjs` strictly validates and removes only this addition for historical hashes, leaving earlier negative guards intact.

The `crider-seamer` project in `content/lab.json` supplies the title for the Research index, project heading, caption and viewer. Its five labeled paragraphs (Motivation, Objective, Challenges, Tasks and Results) appear on Research and AI for Engineering Systems, and `content/research-index.json` places the same project under Smart Manufacturing and Prognostics. The caption links only to the full-size figure. The PNG metadata and [source record](../docs/source-provenance.md#crider-can-seamer) retain attribution. `tests/crider-seamer.test.mjs` checks all four routes and the PNG checksum.

In the [Research navigation](../docs/research-menu-preview.md), `src/research-projects.mjs:researchRenderers` is the common project/figure presentation used by both `src/templates.mjs:createPages` and `src/research-index.mjs:createResearchBrowsePages`. Both read the canonical `lab.projects` records and the build-validated original-image map. `src/publications.mjs:publicationDetails` shares author/status/note presentation with the publication listing. Edit source facts in `content/lab.json`, category memberships in `content/research-index.json`, and presentation in these shared modules, not in generated pages. The active index has only Topics and Problems; project methods text remains in the source. See [presentation contract](../docs/research-presentation.md#shared-project-and-publication-presentation).

### Research Detail Bullets

`src/research-content.mjs` owns the explicit labeled-detail/collaborator list, reused by all project renderings. `src/research-index.css` owns compact detail-list markers and indentation. Data stays in `content/lab.json`; only markup changes. See the canonical [labeled-detail contract](../docs/research-presentation.md#labeled-detail-lists) and [navigation provenance](../docs/research-menu-preview.md#label-bullet-refinement).

## Home Composition Preview

`src/people-links.mjs` renders the four faculty contact icons in the Home
portrait caption. People reuses those links and adds the text CV link.
`src/templates.mjs` renders degree/date and
field/institution rows for both People and the HTML CV. It does not render
`faculty.experience` on the HTML CV. The People template keeps current and past rosters
separate. Home partner lists are rendered from the ordered groups in
`content/lab.json`. See [People and partners preview](../docs/people-partners.md).

An award in `content/lab.json` can carry its own `details` list. The shared
award renderer in `src/templates.mjs` nests each detail inside its parent on
both Home and the HTML CV, preserving filtering at the award level. The teaching
grant description belongs to the Montague award; do not add it as another award.

`src/templates.mjs` shares Education, Courses taught, and award renderers.
The HTML CV shows education, courses and awards; Home follows its hero,
research and news with Awards, partners, Courses taught and the contact panel.
Neither page displays `faculty.interests` or `faculty.recognition`. Both lists
remain in the maintained data. Home's Research focus stays near the top.
The hero's prospective-students anchor remains linked to that panel. Both pages
use native bullets for courses and awards. Course-specific notes live in the
course's `details` array, so the development note follows DAEN 210 even if the
courses change order.

`content/home.json` is Home-only presentation configuration. Its exact canonical
`excludedAwardTexts` are validated by `selectHomeAwards` and never mutate
`content/lab.json`. The maintained-config test locks the owner's two exclusions;
the runtime selector allows any unique, existing, explicit text list without
heuristics or a count rule, preserving future ordinary awards automatically.
`tests/home-simplification.test.mjs` covers this contract and missing-target
mutations for all eight captured paragraphs whose explicit People/CV location
replaces Home. The original 243-paragraph count and historical fixtures remain.
`tests/site.test.mjs` additionally checks every non-Home HTML byte and Home chrome
against the portable Home preservation fixture. Scope and completed local
verification are in [Home preview](../docs/home-preview.md); publication remains
outside this preview-only task.
