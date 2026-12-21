# Website History

## Footer and funding separators | 2026-12-20

Replaced middle dots with commas in the shared footer (22), CV funding headings (16) and Research funding summaries (34). All 22 HTML files matched the previous build with only those replacements, and the other 59 files were byte-identical. All 553 tests passed. Chromium and Firefox checked every page at 375 and 1440 pixels; automated accessibility checks covered Home, CV and Healthcare & Biomechanics at both widths in Chromium.

## Virtual qualification of metal parts | 2026-12-17

Added the approved five-part overview and original PNG to Research, AI for Engineering Processes, Advanced Manufacturing & Materials, and Virtual Testing & Qualification. The index now pads only single-digit numbers, preserving 01 through 09 and displaying 10 correctly. All four pages matched the expected additions; the other 76 files were byte-identical. Chromium and Firefox checks covered mobile and desktop text, accessibility, keyboard focus, zoom and no-script original image access.

## Crider project overview

Replaced Goal and Method with the approved Motivation, Objective, Challenges, Tasks and Results paragraphs. Comparing all 80 build files confirmed that only the Crider body changed on four research pages. Chromium and Firefox checks verified the exact text, mobile and desktop layout, keyboard controls and full-size image access. The title and reviewed PNG are unchanged.

## Crider caption correction

Removed the unrequested Image credit link without a replacement. Comparison of all 80 build files confirmed that only this link changed on the four research pages. The caption retains the full-size figure link, tested in Chromium and Firefox with and without JavaScript. The PNG and its metadata are unchanged.

## TPT Collaborative Seed Grant | 2026-12-16

Added the gait-based dementia risk assessment award to Research Funding and Healthcare & Biomechanics, listed Texas A&M University Division of Research in Funding Partners and synchronized the downloadable CV. The $50,000 is the project total. The eight project totals sum to $3,127,219; federal figures are unchanged. See [validation evidence](docs/validation.md).

## Crider project title and attribution

Renamed the project to Operational Failure Prediction in Smart Manufacturing Using Vibration Data (Crider Foods). Goal and Method follow the heading directly. The figure caption links to the existing photo credit. Comparison against the previous build showed changes only to the title and credit on the four research pages. The original PNG is unchanged. Chromium and Firefox checks covered title wrapping, keyboard controls, zoom and the original image link without JavaScript.

## Crider Foods can seamer

Added the reviewed figure and linked photo credit to one shared project on Research, AI for Engineering Systems, Smart Manufacturing and Prognostics. The 2560 x 1504 PNG matches the approved original. Removing the new article and overview link restored the previous HTML byte for byte. All 531 tests passed. Chromium and Firefox at 390 and 1440 px passed the layout, keyboard, zoom and automated accessibility checks. Both also opened the original without JavaScript.

## Nested funding entries

All seven grant leads are bold black bullets, and each title and collaborator note is a separate nested bullet. Verified all 523 tests and the rendered list at 390px and 1440px; grant data and the downloadable CV are unchanged.

## Role-first research funding

The HTML CV now leads each grant with the faculty role, sponsor, period and amount in black body-size type, with the full line bold for PI grants only. The title and any linked title follow on the next line. Verified all seven records in mobile and desktop Firefox, preserving the PDF and the rest of the CV page.

## IJOC Meritorious Reviewer Award

Added the 2026 recognition to Home and CV awards with the official IJOC roster link. The December 8 News entry displays a rendering of the owner's certificate and links to the original PDF. Verified pixel equivalence, the rebuilt CV's page 4 hyperlink, preservation of the prior content, and Home/CV/News at 390 and 1440 pixels in Firefox.

## Home Portrait Contact Icons

Replaced the email address beneath the Home portrait with the existing Email,
Faculty profile, Google Scholar and LinkedIn icon links. The People page retains
its additional CV link. All 522 tests passed; the Home caption was the only
changed build output. Browser checks covered keyboard order and touch targets
at viewport widths of 320, 390 and 1440 pixels.

## Course and Award Bullets

Both Home and the HTML CV use one bullet per course. The development note is
a child of DAEN 210. The CV award list also uses native bullets, preserving
Montague's nested grant detail. Only Home and CV HTML changed in the build;
519 tests and desktop/mobile browser checks passed. The PDF is unchanged.

## Standalone Courses Taught on Home and CV

Removed the duplicate research interests and recognition lists from both web
pages without changing Research focus, Awards and Honors, courses, or the PDF.
Only the Home and CV HTML changed in the 77-file build. All 516 tests passed;
desktop and mobile browser checks passed on both pages.

## Web CV: Omit Professional Experience

Removed the heading and its three appointment rows from the HTML CV. Research
Funding follows Awards and Honors. The maintained records, downloadable PDF,
and all other built pages remain unchanged.

## Dates First and Single-Line CV Experience

Anna Hartman and Shu Nee Khor retain their groups and descriptions; their
original dates now follow their names directly. The HTML CV displays each of
the three appointments as role, organization (period). Browser checks passed
at 1440, 1024, 390 and 320 pixels; only People and CV HTML changed in the build.

## Past Role Labels (Local Preview)

The People past roster has two degree-level headings. Shu Nee Khor's Student
Intern role and Anna Hartman's full REU program label follow their respective
names before the original dates. The other three entries are unchanged. Only
`people/index.html` differs in the build. Chromium checked both group memberships,
inline text positions, and no horizontal overflow at 1440, 390 and 320 pixels.

## Contacts Below Names and Compact Education (Local Preview)

People contact strips now sit below the name; the faculty CV link reads CV.
Education on People and the HTML CV aligns degree (dates) with field, school.
The 1440px browser view fits all eight student and five faculty credentials on
one line each. At 1024, 390 and 320px, long descriptions wrap without overflow.
The parent verified the build, all 476 tests, name-specific destinations, keyboard
focus, every education record, browser accessibility checks and Windows readback.
Of 77 build outputs, only People HTML, CV HTML and site.css changed. The Home
page, PDF, content records and other routes remained intact.

## People Contacts, Rosters and Home Partners (Local Preview)

Faculty and Ph.D. student names now have matching accessible icon links to
their existing destinations. Current undergraduate Andres Sanchez uses the same
compact list format as the past students without being classified as an alumnus.
Past groups follow one column; Home lists two industrial partners and six funders
individually. The preceding local preview remains on 4202, and the new version on
4203 was reachable from Windows. All 469 tests passed. Native Chromium checked
both routes at widths 1440, 390 and 320, including keyboard access, link targets,
roster order, partner markers and automated accessibility. Only Home HTML,
People HTML and the shared stylesheet changed among the previous build outputs.

## 2026-11-18: Montague Scholar Award Detail (Local Preview)

The recognition sentence, including the $6,500 teaching grant, was stored as a
separate award. It now belongs to the Montague Scholar record and renders as one
nested list item in both Home and the HTML CV. The original text and CTE link
are intact. The only build changes are the exact list regrouping in those two
pages; the CV PDF, News and other outputs are unchanged. All 436 tests passed.
Chromium verified both pages at 390px and 1440px with native nested markers and
no reported axe violations or overflow. Evidence: `.local/montague-subitem/`.

## 2026-11-17: Home Contact Position and Award Bullets - Verified Local Preview

Continued the same uncommitted preview worktree. The unchanged Prospective
Students & Collaborators panel is now the final Home section before the footer;
the hero link and unique target remain intact. Home Awards and Honors opts into
native bullets through the existing list renderer; CV and every other caller
keep their original markup. Canonical text, award exclusions, order and links
are unchanged. No CSS, assets or non-Home output changed.

Expected Home output was derived from the saved 417-test baseline before edits.
Focused RED: five expected failures among 35 tests; GREEN: 35 passed. Parent
independently passed all 419 tests, build and whitespace checks. Of 144 saved
content/public/output files, only dist/index.html differs; all 67 content/public
files and 76 other output files remain byte-identical.

Fresh native Chromium QA:20 page/viewport, four navigation/anchor, six no-JS/
print/200%-text cases and 87 local targets passed with no tested axe, console,
image or overflow failures. Native disc markers and outside indentation were
checked in every Home case. Desktop/mobile screenshots were inspected, the
hero link scrolled to the final panel, and served CV bytes stayed exact. Windows
localhost:4202 responded HTTP200; the revised preview URL was delivered.

Independent review deleg_f6fe58c2: APPROVE, no findings, 35 focused tests passed.
The reviewer independently reconstructed the requested byte-exact change and
confirmed protected output. Parent confirmed all three frozen review files
remained unchanged on receipt; no duplicate review/test cycle was needed.
All follow-up gates are closed. Evidence: .local/home-simplify/followup/ and
docs/home-preview.md. Main remains unchanged; no commit, push, merge or deployment.

## 2026-11-17: Home Simplification - Verified Local Preview

Implemented only in the uncommitted `preview/home-simplify` worktree. Home omits
the repeated biography/profile block and Education; unchanged hero/research/news/
contact content precedes Awards, partners and the original teaching/interests/
recognition section. Explicit exact-text `content/home.json` exclusions hide only
the two approved Master's-related awards on Home. The selector has no allowable
count rule; the maintained config test locks the approved pair. CV retains every
award and all Education, with byte-identical output including whitespace.

Focused test-first RED: 33 tests, 2 passed and 31 expected failures. Focused GREEN:
33/33; full `npm test`: 417/417, none skipped; `npm run build` and whitespace
checks passed, with `TMPDIR=/dev/shm` for tests/build. The 243-paragraph coverage
count is unchanged; eight explicit People/CV destination mutations are rejected.
All 65 original maintained-data/capture/public hashes pass. Of 77 build files,
only index.html changes; the other 76, including 21 non-Home HTML documents,
remain exact. Historical fixtures, original content/assets, CSS/JS and menus are
unchanged. Provenance/contract: docs/home-preview.md; actual commands and logs:
.local/home-simplify/worker-result.md.

Parent independently passed 417 tests, build and whitespace checks. Across 143
baseline content/public/output entries, only dist/index.html changed; all 66
original content/assets and 76 other output files remain exact. Chromium passed
20 page/viewport cases, four navigation cases, six no-JS/print/200%-text cases
and 87 local URL/fragment checks, with no tested accessibility, console, image
or overflow failures. Desktop/mobile screenshots were inspected. Native browser
height decreased from 4506 to 3597px at 1440px width and from 7185 to 5950px at
390px width. Served CV bytes remain exact.

Independent read-only review deleg_fb295d99: APPROVE (local-only), 102 focused
tests passed, no blockers. The reviewer separately confirmed all 21 non-Home
HTML documents and Home chrome against the baseline. Parent confirmed the seven
reviewed runtime/test files did not change afterward. The corrected browser
harness distinguishes existing hover-open behavior from click toggling; both
baseline and candidate behaved identically and no menu code changed.

Preview http://localhost:4202/ and unchanged comparison http://localhost:4200/
respond HTTP200; Windows curl independently verified localhost:4202. The preview
link was delivered to the owner. All local gates are closed. Primary main remains
clean at 1de3cc31240c2a76faaae83b301f678becc10650. No commit, push, merge,
deployment, CV/PDF edit or worker-started server was performed or authorized.
Detailed parent evidence: .local/home-simplify/parent-verification.md and qa/.

## 2026-11-06: TNNLS Reviewer Journal - Published

Added the owner-confirmed IEEE Transactions on Neural Networks and Learning
Systems immediately below INFORMS Journal on Computing in the full CV reviewer
list, matching the existing italic/bullet format. Only this item changes the
body; 10 pages and all links remain intact. Local PDF, website tests/build and
desktop/mobile browser verification passed. See docs/source-provenance.md and
docs/validation.md; full evidence is under `.local/tnnls-reviewer/`.
Independent artifact review approved the single insertion. Branch CI
42242407117 and main Pages run 42242941203 passed for content commit
617cb4842396a8b180bbf9d5475bec7f4beb0d62. Live desktop/mobile, console, accessibility
and actual downloaded-PDF verification passed. Public PDF SHA-256:
`e81477423b15ae658c527f6a902b82416d473e93c67b84daaca3fc9f402e98b5`.
Main is integrated and no release items remain.

## 2026-10-30: FLATE Date and Collaborator Names - Published

The owner-requested FLATE title/date and both Andrew Read-Fuller spellings are
corrected in the authoritative standalone CV and its public download artifact.
The exact November 12 date remains a source comment. Both PDFs have 10 pages;
only pages 4/5 change, all links and the remaining body are preserved. Official
sources, local tests and browser evidence are recorded in docs/source-provenance.md
and docs/validation.md, with detailed artifacts in `.local/flate-name/`.
Independent artifact review approved the exact three corrections. Branch CI
41044423435 and main Pages run 41044533537 passed for content commit
974ceea78a76662c845e80d2de3b8946a8996242. Live desktop/mobile, console, accessibility
and downloaded-PDF verification passed. The exact live hash is
`e8e1fb4d078d461aa65c2b3c9651dff8beddb9d1c9e8abad38a6c87d2824999c`. No release items remain.

## 2026-10-30: Elected QSR Council Member

At the owner's request, the full CV now says Elected Council Member for the
INFORMS Quality, Statistics, and Reliability (QSR) Section, 2026-2028. Only the
word Elected was added; the organization, term and existing source comments
are unchanged. Both PDFs have 10 pages and normalized body comparison confirms
this is the sole text difference. First-page pixels and all URI destinations
are unchanged, preserving the compact contact row. Only activities.tex changed
in the authoritative local source. Evidence: `.local/elected-council/`.

## 2026-10-30: Compact CV Contact Row

At the owner's request, the full CV now has a single contact row in the order
LinkedIn, Google Scholar, Research Page, Email. Email is a mailto-linked label,
not a printed address. All four original URI destinations are preserved.
The prior contact labels and affiliation were both nominal 11pt; only the
contact row now uses the existing 10pt cvbody style. Measured PDF text confirms
the smaller labels share one baseline and affiliation size is unchanged.
The full CV remains 10 pages, with identical remaining body text. Only main.tex
changed in the separate source tree; the short CV remains untouched.
Local and public PDF validation evidence is under `.local/contact-row/`.

## 2026-10-30: CV Header Profile Links

Added underlined LinkedIn, Google Scholar and Research Page labels below the
email in the authoritative full CV. PDF annotations preserve the owner-provided
URLs exactly, including the Google Scholar query. Full addresses are not printed.
The full CV remains 10 pages; body comparison excluding the new row and running
headers is exact. Header and page-flow screenshots were visually checked.
Only main.tex changed in the separate CV source tree. The separate one-page
source already builds to two pages before this task; it was left unchanged.
The public full-CV artifact and manifest are synchronized; local and live
release evidence is retained under `.local/header-links/`.

## 2026-10-29: Session Chair Label

The owner requested removal of `(scheduled)` from the 2026 Session Chair entry
only. The authoritative local CV retains the exact session title and November
2026 date. Full-PDF text comparison confirms that this label is the sole body
change; both PDFs are 10 pages and the Tatthapong presentation award remains
2025. The parent visually checked page 9 and refreshed the public PDF/manifest.
All 148 tests and the deterministic build passed; only the PDF differs in build
output, with HTML, CSS, images and news byte-identical to the verified release.
Evidence: `.local/session-chair/`; final distribution is gated by exact-head
CI/Pages success and public PDF hash/text readback.

## 2026-10-29: Tatthapong ISEN Presentation Year - Published

- Corrected the owner-confirmed second-place presentation award to visible year
  2025 in the local CV and website. Exact day remains only in source comments.
  The news record is in 2025 chronology; sentence, two photos and QSR news remain
  unchanged. The download is the verified current 10-page CV.
- Content commit `8ecfe9538494003e6c2bde3c90a2402179a799d0` passed task-branch
  [CI](https://github.com/data-science-tamu/data-science-tamu.github.io/actions/runs/40962425814),
  was fast-forward integrated into clean primary main, and passed exact-head
  [test/build and Pages](https://github.com/data-science-tamu/data-science-tamu.github.io/actions/runs/40962502835).
- Live [news](https://data-science-tamu.github.io/news/#news-2025), Home and CV
  passed the same 9 desktop/mobile Chromium cases, keyboard/no-JS/print checks,
  with no tested accessibility violations, console errors or overflow. Seven
  fetched HTML/CSS/photo/PDF resources match the verified build byte-for-byte.
  The real downloaded PDF is 10 pages and includes the corrected award year.
- Implementation, PDF synchronization, review, local/CI validation, integration,
  deployment and live readback are complete. Active task entries were removed
  from plan/todo; unrelated consideration-only items remain. Evidence is under
  `.local/presentation-year/` (live-integrity.json, qa-live/results.json, downloaded
  PDF and screenshots). Original Google Sites and immutable captures are intact.

## 2026-10-27: Tatthapong QSR Finalist News - Published

- Added one news item, following the existing Sina QCRE finalist style, for
  Tatthapong Srikitrungruang in the 2026 INFORMS QSR Best Student Paper
  Competition. The competition name links to the official finalist list.
- At the owner correction, the displayed date is `2026.11.01`, the scheduled
  presentation date, not the posting date or finalist-decision date. Future
  presentation wording is retained; no winner/rank claim is made.
- Sol/max implementation and bounded date correction; independent final review
  approved the November 1 candidate. Parent independently passed 139 tests,
  deterministic build, historical-content preservation and desktop/mobile QA.
- Content commit `d2008c4682ff806c6ab5215433fea47305a78986` was pushed on the task
  branch, passed [CI](https://github.com/data-science-tamu/data-science-tamu.github.io/actions/runs/40552290402),
  then fast-forward integrated into clean primary main. [Main test/build and Pages](https://github.com/data-science-tamu/data-science-tamu.github.io/actions/runs/40552388264)
  succeeded for that exact commit.
- Live [news](https://data-science-tamu.github.io/news/#news-2026-11-01) and home
  HTML match the approved build bytes. All 15 news records and 3 homepage
  latest-news records were checked. Chromium checks on both pages at 1440,
  390 and 320 pixels passed, with no overflow, console errors or tested axe
  violations. Link, keyboard focus, no-JS and print checks passed.
- All 14 previous news records, non-news content, CV, source captures and assets
  are unchanged. No remaining implementation or release work for this request.
  Active planning was removed; evidence is in `.local/qsr-news/` and
  [validation](docs/validation.md). Prior unrelated consideration items remain.

## 2026-10-11: Initial Website Implementation and Local Validation

- Created the independent organization website repository and isolated task worktree; the original Google Sites and unrelated repositories were not modified.
- Captured all nine original pages, 25 unique image assets and the unchanged 166640-byte CV PDF with source URLs and hashes.
- Implemented the English editorial redesign with gpt-6.1-sol, reasoning max. Parent review corrections and deployment are separate ownership steps.
- Added a dependency-free Node static generator, shared layouts, responsive CSS, local licensed fonts, mobile navigation, publication filtering, sitemap and 404 page.
- Preserved 20 publication records, 14 news items, 8 research projects, faculty and student records, original statuses and identifiers. Source/CV disagreements are documented rather than silently reconciled.
- Independent source review found one missing year in the corrected J9 research citation; 2025 is restored and regression-tested.
- Independent code review found overly fixed content-count tests, incomplete-tag validation and unknown-category handling. Parent corrections preserve source baselines while permitting new records, reject incomplete HTML and validate publication categories before rendering.
- Parent executed npm test: 23 passed, 0 failed; npm run build: nine content pages plus 404. Tests cover byte-identical rebuilds and unchanged CV hash.
- Parent final Chromium QA: 27 page/viewport combinations, 71 internal URL/fragment targets and 11 interaction checks passed; no tested WCAG A/AA violations, horizontal overflow, image-load or JavaScript errors.
- Completed release evidence follows below.

## 2026-10-11: Organization Pages Release

- Final focused review approved the collision-free synthetic publication fixture. Current content and in-memory future J17/J18 and dense-ID scenarios were verified without writing test records into maintained content.
- Feature-branch CI run 38154637890 succeeded; approved commit e163dcfb4719b799a85d0438211353f6c16c3f8e was integrated into the primary main worktree and pushed.
- Main workflow run 38154808069 succeeded in both test-build and deploy jobs.
- https://data-science-tamu.github.io is live with HTTPS enforced. Published artifacts match the verified build; 49 live integrity requests passed.
- Repeated the complete browser QA against the public URL: 27 page/viewport cases, 71 local targets and 11 functional checks passed.
- No unfinished implementation items remain. External-link availability and source/CV status differences are documented limitations, not fabricated corrections.

## 2026-10-11: Record Visibility Considerations

- Recorded the requested prior suggestions 2, 3 and 4 as consideration-only items in todo.md, with a pointer in plan.md.
- Distinguished these options from approved implementation: assess research visibility, qualified collaboration and publicity outcomes before choosing features.
- This documentation-only change does not modify website content, templates, assets, runtime behavior or public-facing output. Strategic recommendations remain proposals, not actions or outreach commitments.

## 2026-10-12 - Reversible Academic Readability Preview

Historical local-only scope; the 2026-10-13 release authorization below supersedes it.

- Responded to owner feedback on the current public/left design, not the separate
  information-architecture prototype. Dedicated preview/academic-readability worktree;
  no public push, main merge or Pages deployment. Baseline main remains7ad88ee.
- White/charcoal academic presentation with one locally hosted type system;
  title34px (29 mobile), section26px, project21px, body17px, supporting15px.
  Removed display-serif typography, gradient tint, oversized title/gutters and
  decorative blocks; retained every substantive section and factual record.
- Source-verified larger rasters added for9 of10 scientific diagrams; all original
  assets preserved. Full-width previews and native100%/Fit/200% reading with scroll,
  keyboard/escape/focus, error and no-JS fallback. Source map/hash/dimension guards
  fail before replacing valid output. Larger images load only on opening.
- Parent reproduced and fixed short-screen/large-text zero-height viewer and
  pre-decoding zero-size scientific previews at their CSS/dimension boundary.
- Verification:50 Node tests, deterministic9-page+404 build,27 viewport/route cases,
 80 local targets,11 existing journeys,30 figure cases, print/recovery/no-JS and
  large-text/short-screen checks passed. Cold-image tests cover all10 figures at
  two widths while requests are held pending.42 original files and243 substantive
  paragraphs preserved. Windows localhost:4175 homepage and original image readback
  match exact local bytes. Public homepage readback still matches baseline.
- Independent review evidence is .local/academic/review.md; see
  docs/academic-preview.md and docs/validation.md for scope, limits and measurements.
- Recovery: backup/pre-academic-20261012 annotates original7ad88ee; verified Git
  bundle retained under .local/academic/pre-academic.bundle. The independent4174
  prototype was unchanged during this task; academic comparison ran on4175. Port4173
  serves primary dist and can change after its next rebuild.

Implementation by gpt-6.1-sol/max (resumed session20261012_202011_ebc116), with
parent-owned integration, browser QA, source recovery and bounded corrections.
No physical Safari/screen-reader test was performed. At this local-only checkpoint,
owner design/public-release approval had not been recorded; see 2026-10-13 below.

## 2026-10-12 - Restrained Academic Polish

Owner requested just a little visual character without returning to AI-style
decoration. Sol/max session20261012_212412_71d983 changed31 CSS lines and added
8 guards. Current nav has a fine maroon rule; the home Research action has a
small rectangular accent; portrait has a fine offset frame; h1/brand tracking
is tighter. White canvas, current type sizes, images, text and layout stay intact.

Parent ran58 tests/build,27 viewport/accessibility cases,80 local targets,
11 interaction flows,30 figure viewer cases and four-width detail/print checks.
Only CSS differs among55 output files; source/asset comparisons confirm no
non-style runtime change. Full pre-polish source backup verified (81 files),
plus before/after screenshots under .local/polish/.

At this historical local-only checkpoint, comparison ran on localhost:4175 and
public main and the separate4174 prototype were unchanged. The earlier Git
approval timeout left the commit unexecuted; no commit retry, push, merge or
deployment was attempted in this pass. That restriction is superseded
by the 2026-10-13 authorization below; independent review is now complete.

## 2026-10-13 - Approved Academic and Polish Release Preparation

- Academic readability implementation and independent review are complete:
  APPROVE, including the cold-image correction and33 pending-load cases.
- Restrained polish implementation and independent review are complete:
  deleg_9b881723 APPROVE; reviewer independently passed58 tests.
- Parent independently verified58 tests/build,27 routes/viewports,80 targets,
  11 interactions,30 viewers, and four-width print/focus/content/type/photo
  invariance plus recovery/no-JS/print. Only CSS changed among55 output files
  in the last polish; the81-file pre-polish archive remains retained.
- Owner explicitly approved GitHub publication of the current academic +
  restrained polish using gpt-6.1-sol/max. This supersedes earlier local-only
  prohibitions and the approval timeout; it does not establish release success.
- Documentation worker reran npm test (58 passed,0 failed), npm run build
  (9 content pages+404;20 publications,14 news items,8 projects) and
  git diff --check successfully on2026-10-13.
- At preparation time, parent-only gates remained: fresh verification; task commit/push+CI;
  main fast-forward/push; exact-head Pages run and live build readback.
  Their subsequently verified completion is recorded below.
- Recovery retains the baseline tag/bundle and pre-polish archive. Use a new
  revert commit for rollback, not reset/force-push. Port4173 follows primary
  dist; a separate worktree at the backup tag provides the original comparison.

## Verified Academic Release (2026-10-13)

- Implementation commit: f39fdb590b66bc8a2957043d1231cc6ab85572a1.
- Task branch CI: https://github.com/data-science-tamu/data-science-tamu.github.io/actions/runs/38414792839 (success).
- Fast-forward integrated into clean primary main and pushed; exact-head test-build
  and Pages deployment: https://github.com/data-science-tamu/data-science-tamu.github.io/actions/runs/38414888674 (both success).
- Public URL: https://data-science-tamu.github.io/.
- Live integrity: 58 requests passed, comparing public HTML/assets/CV and custom
  404 bytes with the verified build. Source-only paths remain custom404 on Pages.
- Repeated live Chromium checks: 27 route/viewport/accessibility combinations,
  80 targets, 11 interaction flows and 30 figure-viewer cases passed.
- Parent and Sol/max each ran 58 passing tests and the actual build. Primary build
  matched all 55 owner-approved preview files. Fresh independent release review
  deleg_37203263 approved the unchanged runtime and dist-only publishing boundary.
- Recovery tag backup/pre-academic-20261012 is also on GitHub; peeled commit is
  7ad88ee1362f885fee1688796e9dbb00a96a6d95. Local bundle and pre-polish archive remain.
- Evidence: .local/release/live-qa/evidence/ and .local/release/live-qa/after/ in
  the academic worktree. Google Sites and separate4174 prototype were untouched.
- Subsequent closeout edits are documentation-only; parent verifies their exact-head
  workflow again before handoff. No Safari/Firefox or physical screen-reader claim.

## 2026-10-13: Research Navigation and Information Hierarchy

- Implemented with gpt-6.1-sol, reasoning max, in isolated feat/research-structure.
- Shared header and home Research disclosures derive three directions from maintained
  content and retain the Research landing-page link, touch/keyboard controls,
  JavaScript-disabled links and print behavior.
- One research-content renderer uses explicit labels, collaborator/citation roles,
  record IDs and nested explanatory notes. All eight projects and their source
  facts/links remain complete. Tasks, Approaches and Applications are real lists.
- Moved the original three-part integration theme/figure ahead of directions.
  White academic type, source-size scientific figures and CV are unchanged.
- Parent found and reproduced two navigation boundaries missed by the initial DOM
  double: CSS-driven focus loss before resize handlers, and hover-only Escape
  originating outside the disclosure. Focused Sol/max corrections use actual nav
  ownership/focusout and document Escape, with RED/GREEN regressions and repeated
  browser verification. No production diagnostic instrumentation remains.
- Parent local gates:83 tests/build; Git-free source export83 tests;22 structure
  scenarios;19 extended nav cases;48 focus transitions;27 page/viewport axe cases;
  80 internal targets;11 existing journeys;30 viewer cases plus8 extra checks.
  Source/asset preservation passed. Full evidence and limits: docs/validation.md.
- Release integration and public readback are not claimed in this entry.

- Independent content/theme and focused final navigation reviews APPROVE; parent
  verified the reviewed runtime hash. Release gates remain tracked in plan/todo.

## 2026-10-13: Research Structure Release

- Integrated7a378bf into primary main after branch CI38438196473 passed; Pages
  run38438288315 passed and actual public HTTPS readback matched55artifact files.
- Public58request integrity check,22structure,19extended navigation,27page/viewport,
  80target,11journey,30viewer and8extra checks passed. Both independent reviews
  approved the final source/runtime. Detailed evidence:docs/validation.md.
- Remote backup/pre-research-structure-20261013 preserves6bcceef for recovery.
  No source-fact,scientific-asset,CV or original Google Sites changes.
- Closed the task plan/todo. Consideration-only strategic suggestions remain unapproved.

## 2026-10-13: Research Menu Visual Correction

- Owner rejected the two-label/two-color Research and Directions presentation.
  The shared researchDisclosure template had introduced the redundant label and
  home diagonal arrow; the generic button rule and isolated Research-link fill
  produced the boxed header toggle and contrasting homepage controls. Earlier
  tests validated that split markup rather than the intended visual grouping.
- Sol/max implementation replaces this with a Research link and adjacent
  icon-only chevron: borderless in the header, same-color contiguous home action,
  shared hover/focus colors and retained keyboard focus indicators. JS unchanged.
- researchLinks shares Overview followed by the existing three directions across
  both dropdowns and the direction-page subnav. Research and Overview both lead
  to /research/. Exact-route current-page semantics are preserved.
- The owner-authored research.theme.title is now the main overview H1, replacing
  the generic H1 and competing integration H2. Scientific content, original
  diagram, publications, source snapshots, assets and CV remain unchanged.
- Parent local verification passed: 86 tests/build; 26 focused menu/appearance
  scenarios; 27 page/viewport accessibility cases and 80 targets; 11 existing
  journeys; 30 figure cases; 8 extra print/error/large-text cases; 48 responsive
  focus transitions; 3 hover-Escape/native-viewer checks. See docs/validation.md.
- Independent review, commit/CI, integration and live readback remain release
  gates tracked in plan.md/todo.md. Recovery tag: backup/pre-research-menu-20261013.

- Independent focused source/test review APPROVE, final reviewed-file hashes
  matched. Worker exit 0; parent owns remaining CI/integration/public readback.


## 2026-10-13: Research Menu Release Verified

- Published 7f25023 after task branch CI 38446195880 and main Pages 38446259522
  succeeded. Primary main has the verified change; both worktrees remain separate.
- Public exact-byte integrity passed 58 requests; the 26 focused visual/menu
  cases, 27 page/viewport checks, 80 targets and 3 Escape/viewer cases also passed.
- Closed plan/todo for this correction. Remote recovery tag preserves 8c634be.
  Detailed evidence and source/asset preservation: docs/validation.md.


## CV Publication Synchronization — Worker Complete (2026-10-13)

Implemented the owner-approved public CV/publisher correction set in the dedicated
CV-sync worktree. Maintained records are now 15 journal, 4 review/revision, 2 working
and 4 conference, ordered as the public CV. J15 replaces the stale J15* review
classification and retains J15-review; every previous publication fragment remains.
The new review/working website IDs do not change any CV BibTeX key.

Canonical structured authors/bibliography replace duplicate metadata/citation
strings. Research selected/project entries resolve recordId through the same
renderer, with all explanatory paragraphs, nested notes and images unchanged.
Public CV annotations/notes are retained; private destinations are excluded.
The current-CV manifest records the existing PDF truthfully, separately from the
immutable original capture manifest. The worker does not rebuild or write the CV.

Test-first evidence: 31 focused regressions failed before production edits; the
first mismatch was 14/2/0/4 vs 15/4/2/4. The corrected suite has 32 passing focused
tests, including an additional real-client-handler/print contract. Mutation checks
reject missing records, a missing journal, wrong author order/DOI and Manufacturing
Letters reclassification. npm test exited 0; the detailed no-isolation run reported
118 passed, 0 failed, 0 skipped. npm run build exited 0 (9 pages + 404, 25 records);
git diff --check passed. Build diagnostic capture now uses file descriptors because
sandbox child-process pipes returned EPERM and suppressed diagnostics; negative
build checks still assert actual nonzero status/error and preserved output.

All 243 source paragraphs retain coverage. Existing research paragraph hash
fixtures are unchanged; only explicit old citation substitutions are allowed.
45 protected source/image/PDF hashes and all unrelated maintained content compare
unchanged. PDF remains 166640 bytes, SHA-256
7f69e03576716d02fcca4eba376c83c874aec7e4851433aaf37228bbc0743264.
Evidence remains in ignored .local/cv-sync/.

Worker browser navigation was rejected by approval policy never; actual browser
layout/console/accessibility checks are not claimed. Parent still owns independent
review, original CV writes, verified PDF replacement/current manifest update,
actual browser QA, commits/pushes, integration, deployment and live readback.
No commit, push or deployment was performed by this worker.

## CV Publication Synchronization - Parent Local QA (2026-10-13)

Applied the backed-up five-source publication-only CV patch and rebuilt public PDF.
Maintained PDF provenance now supersedes the historical capture without modifying
that capture. Parent repeated 118 website tests, 205 publication assertions, 113
CV-source checks and 60 PDF/preservation checks. Actual browser checks passed:
27 route/viewport cases, 81 internal targets, 44 publication interactions and 6
keyboard/download checks. No automated accessibility or console failures.
All 51 protected non-CV assets/config/source captures remain unchanged.
Independent sol/max review and remote release are separate pending gates.

Independent review P2 resolved: CV StudentList separator/trailing whitespace
prevented intended advisee underlines. Real TeX regressions now13/13, source113/113,
PDF/preservation66/66; original CV and served candidate updated. Exact artifact
provenance is in content/cv-current.json. Final focused review remains pending.

### Final independent review: APPROVE

A separate gpt-6.1-sol/max read-only re-review verified the sole P2 remediation,
actual underline drawing, exact two-character CV macro change, preserved baseline
and matching staged/public/dist PDF. No blocking findings remain. Final local
gates: website118, source113, PDF/preservation66, realTeX13 and keyboard/download6
all passed. Branch CI, main integration and live Pages readback are the remaining
release gates and are not claimed by this local checkpoint.

## CV Publication Synchronization - Published and Verified (2026-10-13)

Implementation commit: `ba68f2a742e2b21842a8e0c5d35fe9940b1f3914`.
[Branch CI](https://github.com/data-science-tamu/data-science-tamu.github.io/actions/runs/38482004793)
and [main test-build/Pages deployment](https://github.com/data-science-tamu/data-science-tamu.github.io/actions/runs/38482075910)
both succeeded for that exact commit. Primary main was fast-forwarded and pushed;
only `dist` was deployed. Public site: https://data-science-tamu.github.io/.

Post-deployment HTTPS verification: all58 public-file/private-404 checks passed;
all served public files matched the reviewed build. Publication205 assertions
confirmed15 journal,4 review/revision,2 working and4 conference records. All44
publication interactions and6 keyboard/download checks passed. Live layout/axe
checks covered27 route/viewport combinations and81 local targets with no errors,
accessibility violations or overflow. JavaScript-disabled and print checks passed.

The live10-page PDF was downloaded separately and byte-compared:167272 bytes,
SHA-256 `baf3923c557fc9c8f4ccd2fc48ae412377e7a7dd6926a50a6368f66e096ea65e`.
The original CV sources, final staged PDF and served PDF now agree. Existing
BibTeX keys and all old publication fragments survive; no new BibTeX keys.
The sole independent-review P2 was fixed and re-reviewed APPROVE. No task-specific
implementation or release gate remains open. Earlier pending checkpoints above
are historical, not the current release state. Automated accessibility coverage
is not exhaustive assistive-technology certification.

## 2026-10-13 Publication Presentation Candidate

Owner requests: remove redundant record rows, use J15..J1 consistently across
all pages, make highlights legible, and keep project-index digits on one line.
Implementation used gpt-6.1-sol with reasoning max in its dedicated worktree.
Stored paper IDs/old URLs are stable; a shared order/count-based presentation map
feeds listing, canonical citations, record links and bracketed inline references.
Title links stay DOI-first; bibliography, notes and source data remain intact.
Notes use body-size ink and a thin maroon rule; nowrap nonshrinking project digits
are separate from wrapping titles. No client JS, scientific asset or CV change.

Causes and prior gaps: the listing rendered historical storage IDs as labels
after CV reordering; overview prose also embedded those IDs. Previous tests
protected identity but not sequential presentation. Notes inherited the shared
muted metadata style. Project digits were shrinkable flex children inheriting
overflow-wrap:anywhere; general page-overflow tests did not detect internal digit
line breaks. Guards now act at the presentation map/rendering and scoped CSS.

Evidence: baseline118tests passed. New expected RED reached16failures/1pass,
then17/17targeted GREEN. Parent independently ran135/135full tests, canonical
build and git diff --check successfully. All protected maintained/source content,
CV/images/fonts/JavaScript/dependencies and source fixtures equal e639d2c.
Native browser:254focused checks passed;27page/viewport checks and85local
targets passed; no accessibility/console/overflow failures. Focused checks cover
all13inline-reference items, journal search, same-paper href/title/DOI, original
fragments, no-JS/print, six viewport widths and enlarged text. Desktop/mobile
screenshots were inspected. Independent source reviewer APPROVE was read back
and matched to all4runtime SHA256s; reviewer separately ran17targeted tests.

Local evidence: .local/publication-presentation/{red.log,red-inline.log,green.log,
review.md}, qa/{report.md,numbering-map.json,after/results.json,evidence/qa-report.json}.
Candidate release gate was satisfied by the verified release below.

### Publication Presentation Release Verified

Implementation commit: acb9304cccd417ff4a82cc4a9c76072b11520128. Branch CI
38511150730 succeeded for this exact commit. Parent fast-forwarded clean main
from e639d2c, repeated 135 tests/build successfully, pushed, and verified remote
main equality. Pages run38511199791 succeeded for the implementation commit.

Public readback at https://data-science-tamu.github.io/ passed all58URL/content
integrity checks, including custom404 and non-public source paths. The native
focused browser repeated254checks with0failures on the public origin; general
browser repeated27page/viewport checks and85local targets with0failures.
Public desktop publication and mobile project-index screenshots were inspected.
All15journal display labels descend and resolve the same publications; existing
shared fragments and J15-review still target their original paper identities.

The remote recovery tag backup/pre-publication-presentation-20261013 was read
back at e639d2c232c4682a84cff36bee3db3981cc08300. Local candidate manifest has
55files and matches the unchanged production artifact. Final closeout changes
only planning/history/validation documentation. The requested task is closed;
existing consideration-only ideas remain unapproved and untouched.

Evidence: .local/publication-presentation/qa/live/results.json,
qa/evidence/{live-integrity.json,qa-report.json}, qa/candidate-results.json,
qa/candidate-manifest.json and the independently verified review.md. Coverage
limits remain Chromium and automated accessibility; no native assistive-tool or
external publisher-content audit is claimed. Non-blocking upstream Actions
Node20 deprecation and future Ubuntu-runner migration notices were observed;
workflow changes are outside this correction.

## 2026-10-29 ISEN Presentation Year — Worker Checkpoint

The owner-confirmed ISEN second-place presentation record now displays only
`2025`. Its exact competition day is kept in an inert JSON `_comment`. Only
that record moved, between `2025.10.27` and `2025.09.19`; its sentence, two photos
and `sourceSection: 3` remain exact. Both news render paths share a small date
renderer: full dates retain their existing `time` markup, and year-only strings
use a plain `span.news-date` sharing the existing size/color/numeral styles.
The rich-text sanitizer is unchanged and continues rejecting comments/date tags.

Focused tests were added before production changes. Command:
`node --test --test-isolation=none --test-reporter=tap tests/news-date.test.mjs tests/tatthapong-qsr-news.test.mjs`.
Expected RED: 8 failed/5 passed; implementation GREEN: 13 passed/0 failed.
The default isolated runner reports file-level results in this environment;
in-process TAP exposes individual assertion details without changing config.
The first full run also exposed the source-paragraph guard's original date;
it now permits only this exact approved correction, retaining all 243 paragraphs.
Original capture and historical-news hash constants are unchanged. The shared
test normalizer validates the corrected record and chronology before restoring
only its migration date/position for the old baselines. Mutation checks reject
missing/duplicate/misdated/misplaced records, changed photos/text and unrelated
December reordering. Both render paths exercise full dates and generic years,
and reject exposure of author notes/the exact day, including aria attributes.

`npm test` passed all 13 test files, including deterministic rebuild, source
coverage and internal links/assets/fragments. `npm run build` passed: 9 content
pages + 404, 25 publications, 15 news items and 8 projects. `git diff --check`
passed. Snapshot
comparison of the entire maintained dataset found only the authorized change.
All 53 protected files outside the intended CSS edit remain byte-identical,
including all 10 source captures/manifest, public PDF, current-CV manifest,
images/fonts/JavaScript and sanitizer. The 2026 QSR post is exactly unchanged.
All 10 generated HTML files omit the private date/author notes. README,
provenance, wiki and active planning document the contract and ownership.

Evidence and canonical 55-file build manifest:
`.local/presentation-year/worker-*`. No commit, push, integration or deployment
was performed. Parent gates remain pending: separate local CV source edit/build
and verified public PDF/manifest sync, independent/browser desktop/mobile,
accessibility/console QA, final validation/review, CI, publication and live
HTML/PDF readback. This is a worker implementation checkpoint, not release QA.

## 2026-10-29: ISEN Presentation Year - Parent Local Verification

- Owner-confirmed event date is held only in the CV comment and website inert
  `_comment`; visible award year is 2025. Second-place wording and photos survive.
- Parent independently passed npm test, all 148 individual tests with isolation
  disabled for explicit totals, canonical/deterministic build and diff checks.
  The PDF replacement was followed by another passing npm test and build.
- Independent review deleg_d21d6bd3 approved the implementation with no blockers.
- Chromium checked News, Home and CV at 1440, 390 and 320 pixels: 9 cases, no
  tested WCAG A/AA violations, console errors or horizontal overflow. Target
  date, photo links, 15 records, chronology, unchanged QSR date, keyboard focus,
  JavaScript-disabled reading and print visibility passed. Desktop/mobile
  screenshots were visually inspected; final PDF download matched the manifest.
- Verified PDF is 167722 bytes, 10 pages, SHA-256
  `4e50fb2cd1765d39bac640913ad3b3fab0ab54fcd0b4697ee315724bc57c848e`.
  Exact day is not rendered. Current local CV body differs only by added 2025;
  public PDF additionally catches up already-approved nonpublication updates.
- Evidence: `.local/presentation-year/` with parent test logs, browser-check.cjs,
  qa-local/results.json/screenshots/downloaded-cv.pdf and worker RED/GREEN records.
  Publication/live readback remains a separate gate.

## QSR Webinar News Implementation (2026-11-06)

Added one October 21, 2026 QSR webinar record with the exact official title,
recording, local flyer PDF/JPEG and owner-approved native 800 x 533 acknowledgement
photo. The November 1 Tatthapong finalist announcement already existed and remains
exact, without a duplicate or an attached acknowledgement image. Original content,
CV, templates, styles and client code are unchanged. Initial implementation and
parent QA passed. Shared home copy was corrected test-first to link directly to
the News photos rather than promise absent images below. Final independent
review approved; full tests157/157, native QA27pages/89targets and keyboard
navigation at1440/390/320 passed.
Release verified: implementation0304f28, branch CI42336173060 and main Pages
42336211310 succeeded. HTTPS readback matched all58 build files exactly; live
home/News passed6 viewport checks and30 local targets with no failures. No task
gate remains; measured evidence is in docs/validation.md. Subsequent closeout
edits are documentation-only and do not change public build bytes.

## INFORMS 2026 Lab Photo

Appended the owner-supplied San Francisco photo after the existing 2024/2025
gallery entries, with the same caption format and existing responsive renderer.
Original 6560 x 4928 JPEG bytes are preserved. All other lab content and assets
are unchanged; only people/index.html and the new asset differ in the build.
Sol/max authored the patch/tests; parent applied them through its approval flow.
Focused RED (3 expected failures) became 4/4 GREEN; full suite 161/161, build,
original-content preservation and desktop/mobile accessibility checks passed.
Independent review deleg_8af69089 approved. Implementation bf9aade00aab688da7900d9bd2d40e89314fd0a0
passed branch CI 42378902043 and main Pages 42378950973. All 59 public build
files matched exactly. Live People gallery passed the same 3 viewport and
21 target checks. No task-specific item remains open.


## CV, News and People Refresh - Published

Implementation 8b98974d1c130b555e160737c9c3755f97e7076f is integrated into clean main and publicly deployed. Updated CV-derived fields and selected service/funding/advising, finalist awards, verified News/student links, exact Sina QCRE photos, webinar cleanup and accessible horizontal Lab photos. Supplied PDF was already identical and remains unchanged.

Parent180tests/build, independent UI/content review with corrected provenance follow-up, 30 local and 30 live browser checks/90 targets, mobile touch/keys/no-JS/print/reduced-motion/axe, 61-file exact public readback all passed. Task-branch CI42381564156 and main Pages42381603919 both succeeded for the implementation head. Existing scientific/publication data/assets and separate Research preview are untouched. Detailed evidence: docs/validation.md and docs/cv-news-refresh.md. No implementation/release gate remains for this request.

### Completed Plan


Source: user attachment main_10.pdf, current website data, primary public
announcements, Sina's personal site. Source audit precedes content changes.
Smallest implementation: maintain content/local assets, reuse existing page
renderers, add ordinary student links and a small accessible gallery enhancement
(no dependency/carousel library, autoplay or visual redesign).
Preserve source captures, research comparison worktree and unrelated projects.
Any ambiguous identity, funding amount/date or award status is held for evidence.
Sol/max authors implementation; parent owns independent QA/release. Verification
includes CV text/links, source-fidelity tests, deterministic build, keyboard/touch,
responsive/no-JS/print/reduced-motion, console and accessibility, links/assets,
branch CI, main integration, Pages and exact live readback.


## QSR Council Election News - Published

Implementation d00ed5f60315b0a64219044646f3fab10851dbe6 is integrated into primary main and publicly deployed. One owner-confirmed Council Member announcement for the2026-2028 INFORMS QSR term uses year2026 only and a contextual officers link. News has18 records; Home keeps its three latest items. All17 prior records, their order, every non-News field, source capture, frozen fixture, asset, CV and application code remain exact.

Parent210tests/build, independent review deleg_cdc186cd APPROVE,8local and8live page/viewport checks,30targets, no-JavaScript/print/axe/console and61-file exact HTTPS readback passed. Exact-head task CI42384144524 and Pages42384228294 succeeded. The parent independently extracted the exact role/term from publicCV page8 (.local/council/pdf-page-proof.json). No release gate remains for this request.

### Completed Plan

Add one owner-requested News item from CV page8: elected Council Member, INFORMS Quality, Statistics, and Reliability (QSR) Section, 2026-2028. No exact election day/month is evidenced, so render year2026 only. Official officers page is contextual, not election-date proof. Preserve all17 existing entries exactly and in order. Smallest change is one data record with strict regression tests and provenance; no templates/CSS/JS/assets/CV changes. Sol/max authors content/tests; parent verifies, reviews, integrates and deploys.

## QSR News Photos - Published

Implementation `7d769ba7a45a4c301cbcdffbb2cdfa73585325a8` is integrated into primary main and publicly deployed. Three unchanged original JPEGs are attached to Tatthapong finalist (2026.11.01), Council election (2026), and webinar (2026.10.21) News. The third follows the existing acknowledgement. All wording/dates/order, recording/PDF links, existing assets and other pages are preserved. No runtime code or styling changed.

Parent 231 tests/build, independent review `deleg_66d3141c` APPROVE, source-byte and 72-file immutable checks passed. Task CI `42389717362` and Pages `42389761232` succeeded at the exact implementation SHA. All 64 live files matched build bytes. Live Home/News repeated eight checks over 1440/768/390/320px and 33 targets/fragments, with keyboard original-photo navigation, no-JavaScript/print support, no overflow/console errors/axe violations. No implementation or release gate remains for the request.

### Completed Plan

Add three original JPEGs to existing Tatthapong finalist, Council election and webinar News. Preserve all wording, dates, order and existing media. Reuse current rendering; no runtime/style edits. Sol/max worker owns content/assets/tests; parent owns independent QA/review/release. Verify exact source bytes, only three image-array changes, prior data/assets preserved, full tests/build and desktop/mobile/accessibility. Then commit/push/CI, integrate main, deploy/read back and close history.

## News Source, Photo Chronology And Tense - Published

Implementation 4c040fff0f1783dc0a0e56a17cd7d51331e9320a was integrated into primary main and publicly verified. Montague News and shared Home/CV award now link the individual TAMU award receipt; grants link the department-issued announcement, preserving the QSR Spotlight; 2025 QSR finalist News links the specific official announcement. People photos use the same original objects in 2026/2025/2024 order. Tatthapong's News says presented, retaining finalist/date/photo. No runtime, styling, asset or unrelated content changes.

Final 267 tests/build and exact-approved-data/63-file preservation passed; 60 other built files remain byte-identical. Independent review deleg_121023a3 APPROVE. Task CI42402163545 and Pages42402204642 succeeded at the implementation SHA. All64 HTTPS public files matched build bytes, and live browser repeated16checks across4routes/4widths,42targets/fragments, gallery keyboard/buttons, no-JavaScript/print, console and axe with no failures. Direct sources and source limitations are documented in docs/news-source-corrections.md.

### Completed Plan

Audit all News links for direct institutional evidence; replace owner announcements, reverse People gallery chronology, and change Tatthapong presentation to past tense. Keep source facts, assets, design and all unrelated data unchanged. Worker sol/max implements; parent owns independent QA/review/release. Acceptance: exact scoped delta, tests/build, responsive/keyboard/no-JS/print/a11y, trusted source readback, branch CI/main/Pages/live.

## Owner-Selected Montague CTE Link - Published

The owner explicitly chose the CTE faculty-named-montague-2025-2026.html URL instead of the Scholars receipt. Implementation eb118153129e93fce086ed5b3c59d0ce69d5bcec changes exactly two content hrefs, rendered on Home/News/CV, and corresponding current test expectations. All words, dates, photos, other content and historical before-values/hashes remain unchanged.

Baseline267tests passed; focused RED5pass/33fail preceded edits; final focused38/full269tests passed. Parent build/preservation confirms only three HTML pages changed by the exact href replacement and61otherfiles are identical. Local/live browser16checks/42targets, native screenshots and independent review deleg_f3251448 APPROVE passed. Branch CI42418939373 and Pages42419007080 succeeded. Main/remote were read back and64publicfiles matched the build. External CTE requests still return404/S3error in this environment; the explicit owner-selected link is published without falsely claiming article availability.

### Completed Plan

Use the owner-specified CTE URL exactly for News and the shared Home/CV award. Change only two content hrefs and their current test expectations; retain all historical before-values/hashes. Verify baseline/failing test, full tests, deterministic build, exact preservation and desktop/mobile browser/accessibility; then commit/push, integrate main and read back Pages. External CTE responds HTTP 404 from this environment; this is an explicit owner-selected destination, not newly verified article content.

## 2026-11-11 - Research Local Preview Refinement

The owner requested the Overview link followed by three vertical research directions, removal of Methods, and reusable original project descriptions/figures and publication details. Completed in preview/research-topic-menu only. No commit, push, merge, deployment or primary/other-preview edits.

- Header primary links now form one column; only Topics/Problems and their 12 destinations remain. Existing project Methodologies paragraphs are not removed.
- src/research-projects.mjs shares original full project/figure markup with Overview, directions and browse pages. src/publications.mjs shares canonical publication details. No source copies or invented paper-specific figures.
- Parent: 339 tests pass, build21content+404, deterministic rebuild/fail-closed checks, 65source/assets and10old-body hashes, 24route viewport checks,8menu sizes,105targets,42figurechecks,10page/menu axe+2modal axe with no violations/console errors. Keyboard/touch/hover/noJS/200%text and original-image dialog focus/scale verified.
- Independent review deleg_b62df4c5 APPROVE, 68focused tests pass, no blocking local code/spec findings. Existing W1 Healthcare/Inverse semantic memberships explicitly remain pending evidence/approval.
- Primary main is clean at b9f8086ddbcc29b3bbc37cdc5c6b14b1ad757dc3. HTTPS public Research exactly matches frozen baseline. Baseline4200/candidate4201 restarted and read back successfully.
- WSL space exhaustion interrupted the initial snapshot; only that incomplete task snapshot was removed. Task baseline/snapshots/QA evidence were preserved with byte checks on /mnt/d/wsl_backup/data-science-tamu.github.io/research-topic-menu; sources stay in WSL. No unrelated data cleanup. Browser harness static-vs-runtime false failure was corrected at the comparison boundary; no production changes for that issue.

Evidence: .local/research-menu/revision2/parent-evidence.json, source-freeze.json, preservation.json, parent-tests.log, parent-build.log, qa/report.md, qa/report.json, qa/dialog-report.json, qa/route-checklist.md and screenshots. Editing/source ownership documented in docs/research-menu-preview.md, docs/research-presentation.md and wiki/codebase.md. Remaining owner/content decisions are carried in local plan.md/todo.md.

## 2026-11-11 - Local Research Label Bullets

Owner requested bullet points before bold project labels. `src/research-content.mjs` now groups explicitly labeled paragraphs and collaborator entries into native unordered lists; `src/research-index.css` provides compact hanging indentation. All 8 projects share the same renderer across Overview, directions and topic/problem pages. Text, figures, canonical records, citation sections/notes, menus and membership remain unchanged. No inferred labels, duplicate records or client-script additions.

TDD: baseline339pass; new44tests36expectedfail; targeted122pass; full383pass. Parent independently repeated383tests/build/diff-check. All22built HTML pages match the prior preview after ONLY reversing metadata wrappers in browser DOM;66source/public files byte-identical. Historical hash fixtures were not rewritten. 44desktop/mobile screens and172native bullet checks pass;4axe audits zero violations/console errors.320/800/801/1024px,200%-text,noJS1440/390,print and figure dialog smoke checks pass; actual desktop/mobile screenshots inspected. Independent review deleg_093574b5 APPROVE with46focused tests and no blocking findings. Browser coverage remains Chromium/WSL, not Firefox/WebKit or real screen reader.

Evidence and frozen before-state: `.local/research-menu/label-bullets/` (D-backed task evidence). See parent-evidence.json, parent-tests.log, parent-build.log, source-freeze.json, qa/report.md, qa/report.json and qa/labels-desktop.png. Source/output hashes verified after parent runs. Public Research HTML exactly matches original baseline; primary main clean at b9f8086ddbcc29b3bbc37cdc5c6b14b1ad757dc3. LOCAL ONLY: no commit, push, merge or deployment. Prior W1 semantic-review and owner publication decisions remain separately pending, not modified by this task.

## 2026-11-11 - Research Navigation And Detail Bullets Published

Owner approved the reviewed comparison for publication and explicitly confirmed W1 in both Healthcare & Biomechanics and Inverse Problems & Calibration. Both links and Scientific & Engineering ML are retained unchanged as author-confirmed categorization, with Working paper status. Earlier title-only semantic uncertainty is resolved by the author, not by invented manuscript evidence.

Released vertical Overview/three research directions plus Topics/Problems, 12 browse pages with separate projects/publications/funding, shared canonical project/figure/publication rendering, and native detail-label bullet lists. Original source facts, images, funding/status distinctions and separate Research comparison worktrees were preserved.

Release commit: abcc1ce383205faa2eff125255dbfbfa507aa1ad. Branch CI 43102073696 passed; primary main was fast-forward integrated and pushed; exact-head Pages run 43102167978 passed test-build and deploy. Independent final review deleg_302ae937 APPROVE, 68 focused tests. Parent task and integrated-main suites each passed 383 tests; deterministic builds match all 77 reviewed output hashes. Local preservation, responsive, native list, keyboard/figure and accessibility gates passed (preflight detail in docs/validation.md).

Public HTTPS readback verified all 77 build files byte-for-byte (19287397 bytes). Live Chromium checks: 8 menu viewport cases, 24 browse route/viewport cases, 4 explicit W1 title/status checks, 4 WCAG-tag axe audits with zero violations, zero console/page errors, and functioning figure-dialog focus restoration. Desktop menu and mobile W1 screenshots visually inspected. Live URL: https://data-science-tamu.github.io/research/ . Evidence: .local/research-menu/release/ including branch-ci.json, pages.json, pages-jobs.json, readback-abcc1ce383205faa2eff125255dbfbfa507aa1ad.json, live-browser/report.json, review.md and preflight.json.

No task-specific release blocker remains. Validation limits: Chromium on WSL, not all browser engines or real assistive technologies. GitHub Actions emitted non-blocking action-runtime/runner-image deprecation notices; all jobs succeeded and this release does not change workflows. Recovery baseline b9f8086ddbcc29b3bbc37cdc5c6b14b1ad757dc3 remains in Git; use a reviewed revert, never a force push/reset.
