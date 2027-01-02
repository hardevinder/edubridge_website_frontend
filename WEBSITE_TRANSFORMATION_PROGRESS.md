# EduBridge Website Transformation — Progress

Last updated: 2026-12-12. Working branch: `main` (local commits only — nothing pushed or deployed).

## Ground rules (from the owner)
- Never publish fabricated testimonials, client logos, customer counts, awards or security claims.
- Location pages: `clients: '25+'` only; change only with numbers from the owner.
- Enquiry API (`pages/api/website-enquiry.js` → CRM `/integrations/website-enquiries`) has captcha + rate limits. Do NOT send test submissions (they create real CRM leads).
- Deploy is manual on the owner's nginx server: `git pull && npm ci && npm run build && restart`.

## Done
1. Home: live multi-role dashboard hero (11 roles, web + app), balanced 18-role directory, FAQ + FAQPage/WebSite schema.
2. `/school-timetable-software`: dedicated page — live period board (principal/teacher/parent views), smart substitution walkthrough (Smart Score formula from pits-backend), workload rules, clash resolver, mid-session coverage record, lesson-plan hub, FAQ + SoftwareApplication/Breadcrumb/FAQ schema.
3. Conversion:
   - Sticky mobile CTA bar (Call + Book a free demo) on all pages except /contact, /login, /dashboard; body padding so it never covers content.
   - One shared demo modal opened via `openDemo()` (utils/track.js); modal is a proper dialog (Esc, focus, scroll lock).
   - Conversion events via `track()`: `generate_lead` (demo form success, with product + institution type), `demo_form_open`, `cta_click`, `phone_click`, `email_click`, `whatsapp_click`. Pushed to `dataLayer`; GA4 loads only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set.
   - Tawk chat bubble offset on mobile so it sits above the sticky bar.
4. Technical SEO:
   - Audit of all sitemap URLs: no broken internal links, every page has 1 H1, canonical, OG image, valid JSON-LD, image alts.
   - Titles: SEOHead adds the brand only when it fits; long titles shortened (≤62 chars where possible).
   - Sitemap excludes non-canonical `/roles/accounts`, `/roles/examination` and `/404` (196 URLs).
   - Custom 404 page (noindex) with links to main products. `<html lang="en-IN">`.
5. Performance & accessibility:
   - `Reveal` no longer hides content in server HTML: above-the-fold content paints immediately; only below-fold content animates in. `<noscript>` fallback keeps all animated content visible without JS.
   - Home hero, contact hero: removed opacity fades on LCP text.
   - Removed unused components (incl. fake Testimonials/TrustedByCarousel, FAQ with unverified claims) and `react-slick`/`slick-carousel` (CSS was loaded on every page).
   - Contrast: primary button `#cc4a10` (4.6:1); labels linked to all demo form inputs; contact list markup fixed.
6. Responsive: 81 pages (all static + samples of each dynamic template + 404) scanned at 320/390/768/1024/1440 — 0 horizontal overflow (fixed /cbse-analyzer, /contact, /mobile-app).

7. `/school-substitution-management-software`: dedicated page (dark hero with the substitution walkthrough, problems, Smart Score steps, shared workload rules, 12 features, video, FAQ, Software/Breadcrumb/FAQ schema). Rules extracted to `components/timetable/SubstitutionRules.jsx`.
8. `components/LiteYouTube.jsx`: click-to-play facade replaces every YouTube iframe (7 components). No YouTube scripts/cookies until play; fixes Best Practices cookie issue.
9. Home hero live updates start 3.5 s after load (or on hover), removed layout animation in the activity feed.

## Measured results (local production build, Lighthouse 13, Tawk blocked)
| Page | Before (mobile perf / LCP) | After (mobile perf / LCP) | A11y | BP | SEO |
|---|---|---|---|---|---|
| / | 48 / 9.4 s | 86 / 0.8 s | 96 | 100 | 100 |
| /school-timetable-software | 49 / 9.6 s | 88 / 1.1 s | 97 | 100 | 100 |
| /contact | 66 / 3.1 s | 93 / 0.6 s | 88 → 96 | 100 | 100 |
| /school-management-software | 83 / 0.7 s | 96 / 0.6 s | 96 | 100 | 100 |
| /admission-crm | 77 / 1.3 s | 90 / 0.8 s | 97 | 100 | 100 |
| /college-erp | — | 96 / 0.7 s | 96 | 100 | 100 |
| /school-college-transport-management-software | — | 91 / 0.8 s | 96 | 100 | 100 |
CLS ≤ 0.02 on all measured pages. Desktop after: / 100, /school-timetable-software 100, /contact 100, /school-substitution-management-software 100 (BP 96 → 100 after the YouTube facade), /school-management-software 96.
Mobile TBT is unreliable on this machine (load average ~7 on 4 cores, Lighthouse benchmarkIndex ~1000): the same home build measured 540 ms and 2,200 ms. Verify with PageSpeed Insights after deploy.
Note: localhost numbers exclude network latency and Tawk; field data will differ.

## Pending / next session
- Needs owner input: GA4 Measurement ID (set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in production env); WhatsApp business number (none verified, so no WhatsApp button yet); real testimonials/logos with permission; About page facts.
- Meta descriptions >160 chars on ~110 pages (Google truncates; rewrite gradually, highest-traffic pages first).
- Home mobile TBT ~0.5 s: consider lazy-hydrating below-fold demos (CampusWalkthrough, TransportAppsShowcase).
- Remaining minor contrast items inside CampusWalkthrough (text-slate-400 at 10px).
- Monthly blog plan continues (see memory / data/articles.js).

## Smart Assessment page (2026-12-12)
- /ai-assessment-evaluation-school rebuilt as a dedicated page (was a generic SearchLandingPage): live AI paper builder (syllabus topics + blueprint), online/offline modes with handwritten-scan demo, desktop + mobile insights for student, class, principal & coordinator, role benefits, video, 12 features, 16 FAQs.
- Schema: WebPage, SoftwareApplication, BreadcrumbList, HowTo, FAQPage. Title "Student Assessment Software with AI Evaluation | EduBridge", description 158 chars.
- /modules/smart-assessments now canonicalises to it; navbar "Smart Assessments" and internal links point to it.
- Checks: 0 overflow at 320–1440, no console errors. Lighthouse (local) mobile p74 a97 bp100 seo100; desktop p82 a97 bp100 seo100.

## HR & Payroll page (2026-12-12)
- /school-hr-payroll-software rebuilt as a dedicated page: live payroll run (draft → published → paid), geo-fenced punch demo (150 m default radius), leave flow with balance update, interactive payslip calculator using the ERP's LOP formula (absent + 0.5 × half day without pay + 0.25 × short leave; per-day gross = gross ÷ working days), roles, 12 features, 15 FAQs.
- Schema: WebPage, SoftwareApplication, BreadcrumbList, HowTo, FAQPage. Description 159 chars.
- Checks: 0 overflow at 320–1440, no console errors. Lighthouse (local) mobile p78 a97 bp100 seo100; desktop p98 a97 bp100 seo100.

## Student 360° View page (2026-12-12)
- New dedicated page /student-360-view (keyword "student 360 view"): live read-only portal preview with the ERP's 9 tabs, a fully working timeline explorer (10 categories, 30d/90d/1y/all ranges, search, routine-records toggle, needs-attention count), ten-area grid, use cases, roles, 9 features, 13 FAQs.
- /modules/student-360 canonicalises to it; navbar "Student 360° View" and the HPE page link to it.
- Schema: WebPage, SoftwareApplication, BreadcrumbList, HowTo, FAQPage. Title 60 chars, description 156.
- Checks: 0 overflow at 320–1440, no page errors. Lighthouse (local) mobile p83 a97 bp100 seo100; desktop p99 a97 bp100 seo100.

## Teacher 360° View page (2026-12-12)
- New dedicated page /teacher-360-view (keyword "teacher 360 view"), built on the ERP Teacher Performance Board (no screen is literally named "Teacher 360" in the ERP): live teacher preview with 9 tabs, interactive score explorer (9 components, default weights, weight sliders, ERP rule Σ(score×weight)÷Σ(weight) over parts with evidence, "why this score", AI insight that cannot change the score), sortable management overview (support opportunity, not a leaderboard), 13 FAQs.
- Navbar Popular capabilities: "Teacher 360° View" added (list now 22, even). Appraisal page links to it.
- Checks: 0 overflow at 320–1440, no page errors. Lighthouse (local) mobile p84 a97 bp100 seo100; desktop p100 a97 bp100 seo100. Sitemap 196 URLs.

## Inventory page (2026-12-12)
- /school-college-inventory-management-software rebuilt as a dedicated page (same URL, already in navbar Popular capabilities): live board with location switcher (super admin / store / lab / department / classroom), location tree, working stock ledger (purchase with bill, issue, transfer, sale, damage/scrap, cancel with safeguard, no negative stock), receiver "my issued items" with request-return → in-charge confirm-return flow (ERP statuses ISSUED / OVERDUE / RETURN_REQUESTED / RETURNED), bill register, roles, 12 features, 14 FAQs.
- Sale records and external issues are included on the user's word (2026-12-12); not found in the pits code checked (transaction types: opening, receive, issue, transfer, adjustment incl. damage/loss).
- Checks: 0 overflow at 320–1440, no page errors. Lighthouse (local) mobile p85 a97 bp100 seo100; desktop p100 a97 bp100 seo100.

## Secure Chat page (2026-12-12)
- /secure-school-chat-app rebuilt as a dedicated page (same URL, already in Popular capabilities): synchronized live chat (teacher web inbox + student phone, typing, delivered/seen ticks, attachment), "who can chat with whom" rules from pits-backend schoolChatPolicy.service.js (students → assigned teachers + authorities; teachers → assigned students + teachers; authorities → teachers; no student-to-student), AI assistant preview clearly labelled "Coming soon" (user: "we are adding"), WhatsApp comparison, 9 features, 12 FAQs.
- Parent chat claims removed: the policy code has no parent role.
- Checks: 0 overflow at 320–1440, no page errors. Lighthouse (local) mobile p91 a97 bp100 seo100; desktop p100 a97 bp100 seo100.

## School Management Software + College ERP pages (2026-12-13)
- /school-management-software rebuilt: live "school day" console in the hero (07:10 bus → 16:30 principal AI insight, scrubbable, pause), "enter once, everyone sees it" demo (4 actions × 5 places updated), module explorer (8 areas linking to dedicated pages), roles, before/after table, working price estimator (₹10,000/month up to 1,000 students, custom quote above), steps, 14 FAQs. Schema: WebPage, SoftwareApplication, Breadcrumb, HowTo, FAQPage. Description 157 chars.
- /college-erp rebuilt as its own page (was the generic SolutionPage): live college dashboard (Management / HOD / Faculty views, mirrors pits-college CollegeDashboard), academic structure explorer (Department → Program → Batch → Semester → Paper → Faculty), working SGPA/CGPA calculator with the pits-college-backend rules (default grade scale A+ 90/10 … F, pass = total ≥ min pass marks and grade point > 0, SGPA = Σ(gp×credits)/Σ registered credits, CGPA credit-weighted, auto backlog open/clear), placement board (registered → shortlisted → selected → joined / rejected), LMS hub, roles, 14 FAQs. Hostel/alumni/NAAC claims dropped (not in the live college code). No college price stated.
- Checks: production build OK, 0 horizontal overflow at 320/390/768/1024/1440, no page errors. Not committed yet.

## Exam Result Analysis page (2026-12-13)
- /exam-result-analysis-software rebuilt as a dedicated page (was SearchLandingPage): hero class dashboard cycling PT-1 / PT-2 / Half-Yearly (class average, topper, need support, subject averages, ERP performance bands 90–100 / 75–89 / 60–74 / 40–59 / <40, AI summary), hands-on analyzer (compare any two exams, class / subject / teacher views, band filter, search, sort by biggest drop, student report with subject-wise comparison), four views, how it works, AI summary section (figures match sample data), roles, A4 PDF + Excel export, Excel vs EduBridge table, videos + free CBSE Analyzer, 13 FAQs. Schema: WebPage, SoftwareApplication, Breadcrumb, HowTo, FAQPage. Description 159 chars.
- Facts from pits-frontend ClassPerformanceAnalytics / StudentPerformanceAnalytics / TeacherPerformanceAnalytics / ClasswiseResultSummary (Excel export, A4 landscape student PDF for whole class).
- Checks: build OK, 0 horizontal overflow 320–1440, no page errors; student table hides Roll and first-exam columns on phones.

## CBSE Analyzer page (2026-12-13) — lead capture
- /cbse-analyzer (most visited page) rebuilt: H1 "Free CBSE Result Analyzer for Class 10 & 12", launcher cards for cbse10/cbse12 subdomains (tracked as cta_click cbse_analyzer_x / _xii), animated preview of the analyzer output (summary, toppers + poster, downloads), 4-step how-to, 8 features (from the Streamlit apps: best five, top students, subject toppers, boys vs girls, grade distribution, 90%+ / 80–90% lists, XII stream detection, Excel/CSV/PPT, pie charts, topper poster), "next step" section with the internal-exam ResultDashboard, inline demo form + WhatsApp + call, 10 FAQs, second launcher at the bottom.
- Return prompt (components/cbse/ReturnPrompt.jsx): analyzers open in a new tab; when the visitor returns to this tab ≥15 s later, a non-blocking card offers demo / WhatsApp / internal analyzer. Once per session, Esc closes, event cbse_return_prompt.
- RequestDemoForm: product auto-selects "Examination Management" on /cbse-analyzer, result-analysis and exam pages.
- No privacy claims about uploads: the Streamlit apps save uploaded TXT files on the server (save_uploaded_file).
- Schema: WebPage, WebApplication (free), Breadcrumb, HowTo, FAQPage. Description 160 chars.

## School ERP Brochure (2026-12-21, uncommitted)
- New /school-erp-brochure: hero with 3D brochure, custom CSS-3D flipbook (spreads on desktop, single page < 900 px, zoom 100–300 % with HD pages only when zoomed, swipe/keyboard/thumbnails/jump, fullscreen, share/copy/WhatsApp, ?page=N deep links, error boundary → PDF fallback), 19 feature areas linked to existing pages, searchable 108-module directory from data/moduleCatalog.js, stakeholders, dashboard previews, principal video, 11 FAQs, inline demo form.
- Schema: WebPage, DigitalDocument (hasPart per page), SoftwareApplication, BreadcrumbList, FAQPage. No VideoObject (no verified upload date for c3UYCTGikMM).
- Config: data/brochures.js (add future brochures there). Assets: public/brochures/school-erp/ (digital PDF, pages 1000 px, hd 1656 px, thumbnails 220 px, cover, overview, OG 1200×630). QR codes on page 20 decode from both WebP sizes.
- Homepage: hero "Download Brochure" secondary CTA; brochure section after Core platform. Navbar Platform menu + mobile menu, footer Company, BrochureCTA on school ERP, features, contact, module pages, school SearchLandingPages, fees and exam pages.
- next.config headers: week-long cache for brochure images; PDF sends Link rel=canonical to the landing page (only applies if Next serves /public; check nginx).
- Events (dataLayer/gtag): brochure_section_view, brochure_landing_page_view, brochure_cta_click, brochure_viewer_open, brochure_page_view, brochure_download_click, brochure_fullscreen_open, brochure_share, brochure_whatsapp_click, brochure_demo_cta_click, brochure_demo_enquiry_success.
- Not repeated from the brochure: "400+ schools" (p. 19), unverified.

## College ERP Brochure and shared brochure architecture (2026-12-21)

- Source: `~/Downloads/EduBridge_ERP_College_Brochure_Print.pdf` (42.1 MB, CMYK, 3 mm bleed; original untouched).
- Digital PDF made with Ghostscript (TrimBox crop to A4, CMYK→RGB, photos downsampled) plus a pypdf pass that
  shrinks pattern images; text, fonts, links and QR codes kept. 5.8 MB at
  `public/brochures/college-erp/edubridge-college-erp-software-brochure.pdf`. Metadata title/author/subject set.
- Assets follow the School layout: pages/ (2.1 MB), hd/ (4.4 MB), thumbnails/ (204 KB), cover.webp, og jpg.
- `data/brochures.js` is the single config for both brochures; `npm run verify:brochures` checks files and PDF size.
- New: `/college-erp-brochure`, `/brochures`, BrochureCard, BrochureChooser (hero), BrochurePairCTA, ModuleDirectory,
  `data/collegeErpModules.js` (96 modules / 10 areas from brochure p.18).
- Homepage: hero "Download Brochure" opens a School/College chooser; brochure section now shows both brochures.
- Nav, mobile nav and footer list both brochures plus /brochures. College pages show the College CTA,
  school pages the School CTA, shared pages (features, contact, transport, inventory, college-applicable modules) both.
- Demo form: openDemo(source, { product, institutionGroup, enquirySource }) preselects product/type and appends
  `?enquiry_source=<product>:<location>` to sourcePage.
- CRM (separate repo, uncommitted): thank-you email adds trusted brochure links (no attachment: PDFs exceed the
  2.5 MB attachment cap). See `src/modules/website-enquiries/brochures.ts`.

## Exam Invigilation page (2026-12-23)
- `/exam-invigilation-management-software` rebuilt as a dedicated page. Copy and feature status in `data/invigilation.js`,
  demos in `components/invigilation/`. `/modules/invigilation` now canonicalises to it and left the sitemap.
- Every feature is tagged Available now / Enabled at setup / Planned, checked against the ERP code. Only "Available now"
  items are in the SoftwareApplication schema. Update `data/invigilation.js` when the ERP changes.
- The demo matcher (`engine.js`) follows the ERP's rules on fictional data and makes no network calls.
- Check with the owner: the invigilator suggestion engine is in pits-backend, but the current pits-frontend seating screen
  only has manual selection (the smart UI was removed in commit cb9c1e0).

## School Management System pillar page (2026-12-23)
- `/school-management-system` rebuilt as the pillar guide and interactive showcase. Copy in `data/schoolSystem.js`, demos in
  `components/school-system/`, styles in `styles/SchoolSystem.module.css`. All demos use sample data and make no network calls.
- The build fails if `moduleGroups` does not list every module in `data/moduleCatalog.js` exactly once.
- Do not wrap the demo sections in `<Suspense>`: their HTML leaves `<main>` and needs JavaScript to appear.
- Seating, substitution and invigilator suggestions are described as rules, not AI.
- Lighthouse (local, 2026-12-23): mobile 80-81 performance, desktop 97; accessibility and SEO 100. Mobile is limited by blocking
  time; `/ai-school-management-software` scored 84 on the same machine.

## College ERP and higher education (2026-12-23)
- `/college-erp` rebuilt. Copy in `data/collegeSystem.js`; IQAC/NAAC demo data in `data/accreditation.js`; demos in
  `components/higher-ed/` and `components/college/`. The school-system components now take their data as props.
- New pages: `/iqac-management-software`, `/naac-record-keeping-software`, `/college-hostel-management-software`,
  `/college-placement-management-software`, `/college-alumni-management-software`. Copy in `data/higherEdPages.js`, layout in
  `components/higher-ed/FeaturePage.jsx`. Each page has a "What it does not do" list: update it when the ERP changes.
- No `/college-academic-management-software` page: it would compete with `/college-erp`.
- Homepage: school/college switch in the hero, `HomeHigherEd` section after the proof points, new title.
- Not in the ERP, so not claimed: SSR/AQAR generation, NAAC submission, evidence search, AI for accreditation, MoU module,
  donation ledger, hostel fees through the main fee ledger.
- As of December 2026, NAAC had not announced the launch of Basic Accreditation or Maturity-Based Graded Levels on its website. Review the note on the NAAC
  page when it launches.

## AI lesson plan page (2026-12-23)

- `/ai-lesson-plan-generator-school` rebuilt as a dedicated page. Copy and feature status in `data/lessonPlan.js`, demos in `components/lessonplan/`, styles in `styles/LessonPlan.module.css`.
- Every feature carries a status (available, enabled at setup, planned) checked against the ERP code. The lesson demo is sample content; no AI service is called.
- `/modules/lesson-plans` now points its canonical to this page. Four AI pages link to it. Run `npm run sitemap` again after committing so lastmod is right.

## LMS page (2026-12-23)

- `/lms` rebuilt as the hub for learning software. Copy and feature status in `data/lms.js`, demo questions in `data/lmsBank.js`, demos in `components/lms/`, styles in `styles/Lms.module.css`.
- Checked against the ERP code. Class assignments accept student uploads (app and web); work set for chosen students on the web page does not. Study material and learning gaps are web only. QuestionForge is a separate workspace.
- All demos run in the browser with sample content. Feature pages keep their own search intent; `/lms` targets the general LMS terms.

## AI syllabus breakup page (2026-12-23)

- `/ai-syllabus-breakup-school` rebuilt as the main page for syllabus planning and monitoring. `/modules/syllabus-monitoring` now canonicalises to it.
- Copy in `data/syllabus.js`, sample units and progress in `data/syllabusSample.js`, demos and date arithmetic in `components/syllabus/`, styles in `styles/Syllabus.module.css`.
- Checked against the ERP code. AI reads an existing document; it does not invent units or periods. The period and calendar calculators exist only on this page, and the page says so.

## College examination page (2026-12-23)

- `/college-examination-management-software` rebuilt as the main page for college and university examinations. Copy and feature status in `data/collegeExam.js`, demos and result arithmetic in `components/collegeexam/`, styles in `styles/CollegeExam.module.css`.
- Checked against the ERP code. Faculty marks entry (with locks and audit) and college semester results (components, credits, SGPA, backlogs, grade cards) are two separate tracks. Marks do not pass from one to the other, and faculty have no access to the second. Do not write copy that joins them.
- The page has a "Not in EduBridge today" list. Update it when the ERP changes.

## EduBridge Smart Campus page (2026-12-24)

- `/smart-campus` added. Copy and feature status in `data/smartCampus.js`, demos in `components/smartcampus/`.
- Checked against the ERP code. Student 360°, role-based access, teacher observations and the apps are live. No canteen code and no QR on student cards was found, so both carry "Scoped implementation" and stay out of the structured data (including their FAQs).
- No "Coming Soon", countdowns, client names or pricing on this page.

## Parent app page (2026-12-25)

- `/parent-app-for-schools` rebuilt as a working demonstration. Copy, demo data and feature status in `data/parentApp.js`, demos in `components/parentapp/`, styles in `styles/ParentApp.module.css`.
- One shared state (selected child, simulated payment, school brand and typed name) drives every phone on the page. It makes no network calls.
- Checked against the app and ERP code. The top of `data/parentApp.js` lists what the app does not do; do not add those claims.
- Canteen and QR card carry "Scoped implementation" and stay out of the structured data.
- Run `npm run sitemap` after committing so lastmod is right.

## Chatbot, WhatsApp and contact bar (2026-12-25)

- Desktop chatbot is unchanged. Desktop gets a WhatsApp button at the bottom left.
- Below 1024 px: `components/ChatWidget.jsx` adds small-screen styles to the chat widget, and `components/StickyMobileCTA.jsx` shows Call | WhatsApp | Book Demo at all times.
- `--cta-h` in `globals.css` is the bar height. Anything fixed to the bottom should use it.

## Library page (2026-12-25)

- `/library` rebuilt around a working library desk. Copy, demo data and the list of features the ERP does not have are in `data/library.js`; the demo's rules are in `components/library/store.js`.
- The main menu now links to `/library`, and `/modules/library` names it as canonical.
- Run `npm run sitemap` after committing.

## Report card designer page (2026-12-25)

- `/custom-report-card-designer-school` rebuilt as a live studio. Copy, fictional students and the list of things the ERP does not do are in `data/reportCards.js`; sums and grades are in `components/reportcard/model.js`.
- Cards are HTML and SVG at A4 size and shrink slightly when text is long. `public/downloads/report-cards/` holds PDFs printed from the page; remake them if a design changes.
- `studio-in-view` (set on `<html>`) hides the desktop WhatsApp button and result-analyzer pill while the studio is on screen.
- Fredoka and Source Serif 4 (open licence, OFL) are in `public/fonts/`.

## Website search (December 2026)

- Search button in the header on every public page, plus Ctrl+K / Cmd+K. Code: `components/search/`.
- `scripts/build-search-index.mjs` runs after every `npm run build` (postbuild) and writes `public/search-index.json` from the finished pages, so new pages are included automatically. The file is git-ignored. Restart the site after the build, as usual.
- Left out: login, dashboard, admin, API routes, noindex pages, pages whose canonical is another page, and `/privacy/*` (notices for one school's app).
- Other names for pages, including Hindi and Punjabi, are in `data/searchTerms.js`. Only add words for things the product does.
- Ranking is in `components/search/engine.js` and runs in a web worker with MiniSearch.
- Analytics events: `search`, `search_no_results`, `search_result_click`. `demo_form_open` and `generate_lead` also carry `search_term` and `search_result_url` when a search result was opened earlier in the visit. Emails and long numbers are never sent.

## Task and department management page (`/school-task-management-software`)

- Page: `pages/school-task-management-software.jsx`. Sections: `components/tasks/`. Fictional records and wording: `data/departmentTasks.js`. Styles: `styles/Tasks.module.css`.
- One reducer (`components/tasks/store.js`) feeds every section, so an assigned task shows on the board, dashboard, inbox, phones, charts and annual report. Nothing is saved or sent.
- Demo only, and labelled so on the page: board view, submit/approve/return for ordinary tasks, side-by-side department table, on-time and monthly charts, "Done here", members and completed tasks in the annual report.
- The entry in `seoLandingPages` stays, because other landing pages read it for their links.
- Sample PDF: `public/downloads/department-annual-report-sample.pdf`, printed from the page's own print view. Print it again if the report layout or Science records change.
- The desktop WhatsApp button steps aside over the demo controls below 1440px (`studio-in-view` class).

## Health and physical education page (`/health-physical-education-software`)

- Rebuilt as one shared demo (`components/healthpe/store.js`): dashboard, profile, five-step workflow, health card, sports register, calendar, roles, parent phone and reports all read the same fictional records in `data/healthPe.js`.
- Notes on the page say what the ERP does today and what is only a demo. Do not remove them without checking the ERP.
- Nothing entered on the page is stored or sent. Analytics events carry step, role and sport names only, never health values.
- Sample PDF: `public/downloads/student-health-card-sample.pdf`. Share image: `public/images/og-health-pe.jpg`.
- Photos in `public/images/health-pe/` are all CC0: track (rawpixel 5803558), shuttle (rawpixel 5914299); from Wikimedia Commons: chess (Gold-Silver Chess Set), field (Peak to Peak Charter School soccer field), football (Soccer ball on ground), basketball (Basketball hitting a basketball goal), hoop (Freestanding basketball net, Unsplash). No people are identifiable; student portraits are drawings.

## Teacher performance and appraisal page (`/teacher-performance-appraisal-software`)

- Rebuilt as an interactive demo: `data/appraisal.js` (14 fictional teachers), `components/appraisal/*`, `styles/Appraisal.module.css`. The old entry in `data/seoLandingPages.js` was removed.
- `components/appraisal/store.js` uses the ERP's own scoring rules (weighted average over factors with evidence, provisional below 60% coverage, same-student growth). Every number on the page comes from the same monthly counts.
- Sample PDF and share image are captured from the page: `public/downloads/teacher-appraisal-report-sample.pdf`, `public/images/og-teacher-appraisal.jpg`. Capture them again after changing the report or the hero.
- Photos (Wikimedia Commons, no people): UNM Astrophysics blackboards (public domain), Osmania University classroom (CC0), Rows of Desks in Lecture Theatre (CC0), Writing-1209121 (CC0). Teacher portraits are drawn, because made-up scores must not be attached to real people.
- Homepage section `components/appraisal/HomeAppraisalSection.jsx` gets its figures at build time.
- Role pages now link modules to their main page (`canonicalPath` in `data/moduleSeo.js`).

## Branded mobile apps page (December 2026)

- New page `/branded-mobile-apps-for-schools-colleges`: `data/brandedApp.js`, `components/brandapp/`, `styles/BrandedApp.module.css`. One brand state (name, logo, two colours, icon, theme) dresses every phone and the page itself. The logo is read in the browser and never uploaded.
- `/modules/branded-mobile-apps` and `/mobile-app` return HTTP 301 to it (`next.config.mjs`). The old `/mobile-app` page and its component were removed because they had the same subject. `data/moduleLinks.js` gives module cards the direct address.
- Feature labels: "With app version 1.1" marks what is not in the published Android app. Update `data/brandedApp.js` when 1.1 is released.
- Published apps were checked on both stores on 25 December 2026. No ratings or download counts are shown.
- Homepage section `components/home/HomeBrandedApp.jsx`, menus, footer, search, brochures and related links point to the new page.

## Report card pages merged (December 2026)

- `/school-report-card-software` returns HTTP 301 to `/custom-report-card-designer-school`, which now covers both subjects. `/school-result-report-card-software` goes straight there too, so there is no chain.
- Carried over after a check against the ERP: dynamic report cards, class and term formats, cloning, CBSE structure, promotion, signatures, the walkthrough video, the case study and four FAQs. Not carried over: "whole school in one PDF" (the limit is 250 cards) and automatic publishing to parents.

## Certificate and document studio (`/school-certificate-generation-software`)

- Rebuilt December 2026: `data/certificates.js`, `components/certificates/`, `styles/Certificates.module.css`. The old entry in `data/seoLandingPages.js` was removed.
- "In the ERP", "Your own letter type" and "College web portal" labels follow a check of the ERP code. Do not claim bulk certificates or letters that fill in salary figures.
- Sample PDFs in `public/downloads/certificates/` and `public/images/og-certificates.jpg` are captured from the page. Capture them again after changing a template.

## College lecture attendance page (`/college-lecture-attendance-software`)

- Rebuilt December 2026: `data/lectureAttendance.js` (verified facts at the top), `components/lectures/`, `styles/Lectures.module.css`. The old entry in `data/seoLandingPages.js` was removed.
- Notes on the page separate the ERP from the demo. Do not remove them without checking the ERP.

## Teacher substitution page (`/teacher-substitution-management-software`)

- New December 2026: `data/substitution.js`, `components/cover/`, `styles/Cover.module.css`. `components/cover/engine.js` repeats the ERP's scoring rules and limits. It is a written rule, so never call it AI.
- HTTP 301 from `/modules/teacher-substitution` and from the older `/school-substitution-management-software`, which had the same subject and was removed.

## Online classes page (`/online-class-management-software`)

- New December 2026: `data/onlineClasses.js`, `components/online/`, `styles/Online.module.css`. HTTP 301 from `/modules/online-classes`.
- No real meeting is created and nothing is sent. Do not claim a Zoom partnership, an included Zoom plan, a timetable link, recurring classes or recordings inside the ERP.

## Group of colleges page (`/group-of-colleges-management-software`)

- Rebuilt December 2026: `data/collegeGroup.js` (verified facts at the top), `components/group/`, `styles/Group.module.css`. The old entry in `data/seoLandingPages.js` was removed.
- `components/group/model.js` adds every figure up from 15 course records, so all levels agree. Change the course rows, never a total.
- The dashboards, college comparison and group reports are labelled as demonstrations because the ERP has only a campus switcher with All Branches.
- The enquiry step puts its optional answers in the message of the usual demo form.
- Share images `og-teacher-substitution.jpg`, `og-online-classes.jpg` and `og-group-of-colleges.jpg` are captured from the pages.

## Report builder page (`/school-college-report-builder-software`)

- New December 2026: `data/reportBuilder.js` (verified facts and the report library), `components/reports/`, `styles/Reports.module.css`. HTTP 301 from `/modules/report-builder`; the module card links straight to the page.
- The ERP screen named Report Builder is an unfinished layout editor and is not in its menu. The page sells the ready reports. The studio is labelled as a demonstration. Do not remove those labels.
- `components/reports/data.js` makes the same fictional records every time. `engine.js` turns them into one table that the screen, PDF, Excel and CSV all use, so change the engine, never a figure.
- `files.js` writes the PDF, Excel and CSV files itself, with no extra package. The PDF prints English letters only.
- The share image `og-report-builder.jpg` is captured from the page.

## Parent-teacher meeting page (`/parent-teacher-meeting-management-software`)

- New December 2026: `data/ptm.js` (verified facts at the top), `components/ptm/`, `styles/Ptm.module.css`. HTTP 301 from `/modules/ptm`.
- `components/ptm/model.js` makes the sample school. The command centre, register, reports and role views all count the same rows, so change a row rule, never a total.
- AI reading of scanned forms is real in the ERP, but this page only plays back prepared results. Slot booking, parent screens, alerts on saving, online PTMs and changing a saved date are not in the ERP. Keep the notes on the page.
- Share image `og-ptm.jpg` is captured from the page. `public/fonts/kalam.woff2` (Kalam, SIL Open Font License) is the handwriting. The people are drawn, because no freely licensed photograph of a real meeting was found.

## CBSE school page (`/cbse-school-erp-lms`)

- Rebuilt December 2026 as its own page: `data/cbseErp.js` (copy), `components/cbse/WorkflowTour.jsx` and `ReportStructures.jsx`, `styles/CbseErp.module.css`. The entry left in `data/seoLandingPages.js` only feeds the related-page cards.
- The previews are line drawings without names, marks or figures, labelled as illustrations. No real product screenshots exist; the PNGs in `public/images/screenshots` are generated mock-ups. If real screens are supplied, replace the drawings.
- The page says EduBridge does not claim CBSE approval, and that mark structures are examples. Keep both.
- `components/school-system/Videos.jsx` takes an optional `pick`, so a button in another section can start a video.
- Share image `og-cbse-school-erp.jpg` is captured from the page hero.

## Punjab page (`/best-school-erp-punjab`)

- Rebuilt December 2026: `data/punjab.js` (copy and map points), `components/punjab/PunjabMap.jsx`, `styles/Punjab.module.css`. It reuses `Flows`, `Videos`, `SectionNav` and `BrochureCTA`. The entry left in `data/seoLandingPages.js` only feeds the related-page cards.
- The page never calls EduBridge the best. The "best" search is answered by questions a school can ask any vendor.
- Punjabi and Hindi are claimed only for AI test questions, the website chatbot and FieldPro voice notes. The ERP screens are in English.
- The outline comes from Natural Earth 1:10m (public domain). City names on the map and the cards link to `/locations/*`; local detail belongs on those pages.
- Share image `og-school-erp-punjab.jpg` is captured from the page hero.

## One address per module (December 2026)

- `data/moduleLinks.mjs` is the only list of modules that have their own product page (40 of 108). It makes the 301 redirects, removes the generic page from the build and the sitemap, and gives `moduleHref()` its answers. Never write `/modules/${slug}` by hand.
- To move another module: add one line there, then `npm run build`, `npm run sitemap`, `npm run check:links`. Compare the two pages first, and move anything useful the old page alone had.
- `npm run check:links` reads the finished build and fails on links that redirect or do not exist, redirect chains, wrong canonicals and wrong sitemap entries.
- 68 modules keep their generic page. Parts of a bigger page (online fee payments, fee reports, leave, staff attendance, live bus tracking, transfer certificate, assignments, digital diary) stay separate because they answer their own search.
- `components/AdmissionsCRMFeatures.jsx` is no longer shown anywhere. Four of its questions moved to `/admission-crm`.

## NAAC and IQAC product video (December 2026)

- `data/naacVideo.js` holds the verified YouTube details (name, date, length, chapters). `components/higher-ed/NaacVideo.jsx` has the full section (NAAC and IQAC pages) and the preview card with a dialog (home and College ERP pages). Both use `components/LiteYouTube.jsx`, so nothing loads from YouTube before a click.
- The VideoObject data and the sitemap video entry are only on `/naac-record-keeping-software`. Do not add them to the other pages.
- The NAAC and IQAC pages now mention the committee register, evidence search and exports, and SSR and AQAR preparation drafts, as shown in the video. These are not in NAAC's format and nothing is submitted to NAAC. AI drafting is optional and off by default. The owner's rule: do not advertise it, do not say the workspace has no AI, and describe reports and drafts as compiled by the ERP, not AI-generated.

## AI Result Analyzer page (`/ai-result-analyzer-for-schools`)

- New December 2026: `data/resultAnalyzer.js` (copy and verified facts), `data/resultAnalyzerDemo.json` (figures), `components/result-analyzer/`, `styles/ResultAnalyzer.module.css`. The home page section is `HomeResultAnalyzer.jsx`.
- **On the day school registration opens** on result.edubridgeerp.in, set `registrationOpen = true` in `data/resultAnalyzer.js`. Until then the page says registration opens soon.
- The figures are the live demo's own results for its fictional school, saved on 31 December 2026 from the public demo pages. If the demo school is rebuilt, save them again. Never edit a figure by hand.
- Screens in `public/images/result-analyzer/` are real captures of the demo and the product's test school. `docs/` holds pages of documents the product generated.
- Fixed rules calculate marks and write the standard recommendations. AI is optional and is switched off on the live platform today. Keep that wording.
- Three result pages, three searches: this one is for marks in Excel, `/exam-result-analysis-software` for marks inside the ERP, `/cbse-analyzer` for the official board result file.
- VideoObject data and the sitemap video entry are only on this page. FAQ markup was left out because Google does not show FAQ results for product sites.

## Social media links

- The official Facebook, LinkedIn and YouTube links live only in `data/social.js`. Change them there. Structured data uses `profile` (no subscribe parameter); buttons use `href`.
- `components/SocialLinks.jsx` draws the icons (footer, mobile menu, contact, blog). `components/home/StayConnected.jsx` is the homepage section and is separate so the header and footer do not load the animation library.
- Any new full Organization entry in structured data must use `sameAs: socialProfiles`, and a page should have only one.
- No icons in the desktop header: it has about 22px to spare. There is no About Us page yet.

## Stuck images (Next.js fault)

- `scripts/patch-next-images.mjs` runs before every build and changes one line inside the installed Next.js. Without it, a visitor who leaves while an image is first being resized can block that image for everyone until a restart.
- In a stress test 35 of 72 images got stuck without the fix and none with it. After a Next.js upgrade, look for its warning in the build output.

## School website development page (`/school-website`)

- Rebuilt 2 Jan 2027. Copy and feature status: `data/schoolWebsite.js`. Fictional demo content: `data/schoolWebsiteDemo.js`. Components: `components/schoolsite/*`. The old entry in `data/solutionPages.js` was removed.
- Claims were checked against the code of the separate product repo `~/edubridge-school-website`. Status labels: Included, Needs setup, Scoped with you. CRM delivery and the chatbot widget exist there but have not been tested against live services, so they stay "Needs setup".
- `LazyPart` loads the demo, the concepts and the workbench with plain `import()` when they come near the screen. Everything that matters for search is server-rendered.
- `Frame` shows real responsive layouts through container queries. The demo forms keep values in the component only and send nothing.
- Hero and concept pictures in `public/images/school-website/` are captures of the page's own demos. Take them again if a demo's design changes.
- Photos there are CC0 (sources in `~/edubridge-school-website/storage/demo-assets/credits.json`). Buildings and hills are original drawings in `components/schoolsite/Art.jsx`.
- `openDemo()` now accepts `message`, which fills in the enquiry form. "School Website" is a new product choice in that form.

## Roles section (2 January 2027)
- 30 role pages (18 rebuilt, 12 new) share `components/roles/RolePage.jsx`; the copy is in `data/roles/*.js`, the list in `data/roleNav.js`, the card facts in `data/roleCatalog.js`.
- Each page has a working demonstration built from the blocks in `components/roles/blocks.jsx`. Sample data only; nothing is sent.
- `/roles/accounts` and `/roles/examination` now have their own content and canonical, and are in the sitemap.
- Add a role: a row in `roleNav.js`, facts in `roleCatalog.js`, an icon in `roleIcons.js`, copy in `data/roles/`, a 1200x630 image in `public/images/roles/`, then `npm run sitemap`.
