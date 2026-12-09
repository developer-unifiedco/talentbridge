# Repository Guidelines

## Product Requirements

The *TalentBridge Qatar – Website Redesign & Development* brief defines a recruitment platform for job seekers, employers and recruiters, and administrators.

- **Public website.** Redesign the site with a modern, professional, responsive layout. Include Home, About, Services, Employers, Job Seekers, Careers, and Contact pages, plus job categories and vacancy listings.
- **Candidate portal.** Register job seekers with personal details, phone, email, country, nationality, qualifications, experience, job category, and salary expectations. Accept résumé or CV uploads.
- **Employer portal.** Register employers and collect their staffing requirements. Store all candidate and employer submissions automatically in the database.
- **Admin dashboard.** Manage candidates, employers, vacancies, applications, and recruitment status. View, edit, and download candidate résumés. Filter candidates by category, qualification, experience, country, nationality, and salary. Export candidate data to Excel.

The brief identifies the [current TalentBridge site](https://www.talentbridgeqatar.com/) and the [Candidzone reference site](https://www.candidzone.net/).

## Homepage Development Plan

The homepage should give candidates and recruiters a clear first action. Prioritize **Browse jobs** and keep **Request staff** visible on the first screen. Treat Careers as the proposed public vacancy index.

### Reference Websites

- **Candidzone** is the closest Qatar recruitment peer. Its homepage pairs a company introduction with separate job seeker and employer paths, then expands on services, sectors, and contact options. [Candidzone homepage](https://www.candidzone.net/)
- **Meem Business Services** presents its services in plain language and explains the enquiry process in ordered steps. [Meem homepage](https://meembusiness.com/)
- **Hays Middle East** shows how an employer can move from recruitment services to a dedicated workforce enquiry. [Hays employer enquiry](https://www.hays.ae/recruitment/recruit-now)
- **Airswift Qatar** shows current vacancies by role, location, and contract type, with a candidate registration path for visitors who find no match. [Airswift Qatar jobs](https://www.airswift.com/candidates/qatar-jobs)
- **Bayt Qatar** is a reference for keyword search, filters, and location on the Careers results page. [Bayt Qatar jobs](https://www.bayt.com/en/qatar/jobs/)

### Homepage Sections

The plan has 11 sections, including two that depend on confirmed content, plus a shared header and footer.

1. **Hero.** Introduce recruitment in Qatar and offer **Browse jobs** and **Request staff**.
2. **About TalentBridge.** Explain who the company serves in a short introduction and link to the About page.
3. **Choose your path.** Give job seekers and employers separate entry points to their respective resources.
4. **Current vacancies.** Preview published openings and link to the full Careers list.
5. **Browse by job category.** Link candidates to Careers results filtered by approved job categories.
6. **Recruitment and staffing services.** Summarize the services TalentBridge offers and link to the Services page.
7. **Industries we serve.** Show confirmed sectors for employers, with a staffing enquiry path for each where useful. Publish when sector coverage is confirmed.
8. **How to apply.** Explain candidate registration, CV submission, and what happens next. Link to the candidate portal.
9. **How to request staff.** Explain what information employers need to submit and what happens after their request. Link to the employer portal.
10. **Clients and success stories.** Feature approved client logos, testimonials, or a hiring case study when available.
11. **Contact TalentBridge.** Provide verified contact details and a direct route to send a staffing enquiry or submit a CV.

### Build Sequence

1. **Establish the visual direction.** Confirm the TalentBridge logo, available photography, approved services, and publishable vacancies. Propose a split hero with left-aligned copy and one Qatar workplace photograph. Trial Chivo and a palette of warm white `#FAF8F5`, white `#FFFFFF`, ink `#22252A`, muted text `#59555C`, and Qatar-inspired maroon `#76233D`, subject to confirmed brand assets. Use one brief hero entrance and one restrained photo-led moment that respect reduced motion.
2. **Build the page in the existing App Router.** Create the shared header and footer, then follow the section order above. Use “Find work and hire in Qatar” as the draft hero headline. Use aligned section edges and distinct layouts for vacancy rows, the services overview, and the two processes. Stack text and actions ahead of imagery on mobile.
3. **Connect the journeys.** Send **Browse jobs** to Careers with shareable keyword and category filters. Show up to four published vacancies on the homepage, each with a title, location, employment type when available, and a link to its details. Offer candidate registration when there are no vacancies. Route CV and staffing actions to their respective portal entry points. Verify those destinations before release. Use server-rendered content, optimized image dimensions, and small client components for interactive controls. Use styled UI SDK selects or comboboxes for choice fields when added.
4. **Verify before release.** Run `npm run lint` and `npm run build`. In Playwright, check at 320, 390, 768, and 1440 px, then exercise both audience journeys, keyboard focus and Escape dismissal, reduced motion, long job titles, and empty vacancy results. Review semantics, contrast, touch targets, overflow, link destinations, image sizing, and page metadata.

### Current Homepage

The homepage introduces Talent Bridge as a Doha recruitment and staffing consultancy. The hero shortcuts and audience dropdowns link to vacancy information, online CV submission, staffing enquiries and sections for job seekers and employers. The first four sections after the hero cover job seekers, employers and recruiters, staffing services, and the industry directory. `app/recruitment.ts` holds the menu links, service descriptions and process steps. The company introduction, career resources, hiring process, FAQs and contact follow the directory. Use the supplied Talent Bridge for Consulting logo in the header and footer, with its bridge emblem as the favicon. The palette combines navy, blue and teal with white and pale blue surfaces. Locally hosted Rethink Sans sets the type. Edit shared theme variables at the top of `app/globals.css`. The workplace photos are illustrative. Add client stories when approved material is available.

The searchable directory at `#industries` uses a distinct workplace photograph and role examples for all twelve departments. Keep image paths, directory results and sector-specific CV advice aligned through `app/sectors.ts`. [Company recruitment departments](https://talentbridgeqatar.com/)

The expandable CV, interview and workplace guides and the sample staffing brief live in `app/career-resources.tsx`. The vacancy section shows an empty state and offers the online CV submission form at `/apply`. Candidate details and PDF CVs are stored together in SQLite outside the public directory. The Docker configuration mounts a persistent data volume and the README documents server-side review and retrieval. The general enquiry form at `#contact` prepares an email draft. `app/company-contact.ts` holds the contact details used throughout the homepage. Confirm both contact details before launch. The legacy site returned an expiry notice during review. The hero entrance and hover transitions honour reduced motion. [Company contact page](https://talentbridgeqatar.com/pages/contact.html)

## Project Structure

TalentBridge is a Next.js App Router project using React, TypeScript, and Tailwind CSS. The home route lives in `app/page.tsx`, the root layout in `app/layout.tsx`, and global styles in `app/globals.css`. Static assets live in `public/`. Docker development configuration lives in `Dockerfile` and `docker-compose.yml`.

## Development and Testing

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts the development server at `http://localhost:3000`.
- `npm run lint` runs ESLint. `npm run build` creates a production build, which `npm start` serves.
- `docker compose up --build` starts the containerized development server using the external `devnet` network.
- After changing `package-lock.json`, run `docker compose up -d --build --renew-anon-volumes web` to refresh the web container’s dependency and build-cache volumes.

There is no automated test suite or coverage threshold configured. For code changes, run lint and build and verify the affected behavior. For UI changes, check responsive layouts, keyboard navigation, focus, and interaction states in Playwright.

## Coding and UI Conventions

Match the surrounding code. Use two-space indentation, strict TypeScript, PascalCase component names, and App Router filenames such as `page.tsx` and `layout.tsx`. Follow `eslint.config.mjs`.

For every UI design, implementation, or review task, read and apply these skills from `~/.agents/skills/`: `design-taste-frontend`, `frontend-design`, `impeccable`, `emil-design-eng`, `ui-sdk`, `web-design-guidelines`, and `playwright-cli`. Use accessible, styled dropdowns in place of native selects. Include search inside dropdowns that list many records, such as invoices or customers.

## Commits and Pull Requests

Use short, descriptive commit subjects. In pull requests, describe the change and how it was verified, link related issues when available, and include screenshots for visible UI changes.

## Project Log

Update this section automatically before finishing each project task. Add a dated entry for every change, decision, verification result, or blocker that affects the project. Group related updates by task, record checks that could not run, and update the relevant guideline when a convention changes. Keep earlier entries and omit credentials and personal data.

- 2026-12-05 — Recorded the workspace baseline. TalentBridge has the Next.js starter home page, npm build and lint scripts, and a Docker Compose development setup.
- 2026-12-05 — Added contributor guidelines and established automatic logging of project work in this file. Verified the guide against the workspace files. Git history was unavailable for backfill.
- 2026-12-05 — Reviewed both pages of the TalentBridge Qatar brief and recorded requirements for the public website, candidate and employer portals, and admin dashboard.
- 2026-12-05 — Compared Qatar and regional recruitment references and drafted the homepage design, build sequence, and verification plan. The legacy site returned a domain expiry notice. Impeccable's context launcher and Playwright CLI were blocked by workspace permissions, so the reference review used public page content.
- 2026-12-05 — Revisited Candidzone and expanded the homepage plan from five to 11 sections. Identified confirmed industry coverage and approved client materials as dependencies for two sections.

- 2026-12-05 — Built the homepage, audience dropdowns, category disclosures, contact link, generated imagery, and configurable theme. Verified the served HTML, ten sections, anchor targets, image files, lint, types, and dropdown interaction in a simulated DOM. An isolated Webpack build using the TypeScript API passed. The default Turbopack build and visual Playwright checks were blocked by sandbox permissions.

- 2026-12-05 — Redesigned the homepage with a split portrait hero, six-sector industry strip, illustrated Doha introduction, and separate vacancy and category sections. Updated the wordmark, favicon, local fonts, and theme. Lint, type checking, an isolated Webpack production build, and simulated desktop and mobile menu interactions passed. The Playwright browser daemon and headless Chrome could not launch under the workspace restrictions.

- 2026-12-05 — Integrated the contact section into a full-width footer with a generated West Bay skyline at blue hour, a tap-to-call link, and separate candidate and recruiter navigation. Verified the served WebP, footer link targets, lint, types, and an isolated Webpack production build. Playwright could not start its browser daemon in this workspace.

- 2026-12-05 — Added the homepage contact form above the skyline footer and directed existing enquiry links to it. Verified field validation and email draft encoding in a simulated DOM. Lint, types and an isolated Webpack build passed. Playwright could not start its browser daemon.

- 2026-12-05 — Expanded the industry strip below the hero into a directory covering all twelve published recruitment sectors. Updated recruiter navigation and linked the directory to the enquiry form. Verified rendered sector names, examples, anchor targets and candidate categories. Lint, TypeScript and an isolated Webpack build passed. The Playwright daemon exited before visual checks.

- 2026-12-05 — Restyled all homepage sections, navigation and favicon using the three supplied visual references and gold accent. Added a searchable sector directory entry point, sector shortcuts, image overlays and an editorial photo gallery. Verified served assets, anchor targets, dropdowns and search states in simulated interaction tests. Lint, type checking and the isolated Webpack production build passed. The Playwright daemon and browser preview host were unavailable for visual verification.

- 2026-12-05 — Redesigned the sector section around a large healthcare portrait and alternating engineering and hospitality photo panels. Added three generated WebP images and responsive sizing. Verified optimized image responses, twelve sector entries and homepage anchor targets. Lint, TypeScript and the isolated Webpack build passed. Playwright exited before visual verification.

- 2026-12-05 — Applied the supplied logo and its navy, blue and teal colours across the homepage and favicon. Replaced the abstract hero with a nursing handover scene and prioritised clinical recruitment in the headline, candidate links, staffing copy, sector search and metadata. Checked the served images, both brand placements, clinical search results and menu interactions. Lint, types and an isolated Webpack build passed. The Playwright daemon exited before visual verification.

- 2026-12-05 — Replaced the mixed-industry directory with six clinical recruitment fields and updated search, CV guidance, staffing services, navigation and enquiries throughout the homepage. Added nursing and rehabilitation imagery. Verified links, clinical search results, both dropdowns and optimized images. Lint, types and an isolated Webpack build passed. Playwright exited before visual verification.

- 2026-12-05 — Added a clinical workplace gallery, interview preparation guide and illustrative ward staffing brief. Added four generated WebP images and updated audience navigation and footer links. Verified served image variants, search, dropdowns and homepage anchors. Lint, types and the isolated Webpack production build passed. The Playwright daemon exited before visual verification.

- 2026-12-05 — Updated the entire public homepage to reflect all twelve company recruitment departments, including sector-specific roles and CV tips. Revised candidate and employer resources, menus, metadata and contact enquiry copy. Added five generated images for the careers-event hero, maritime, education and technology gallery and candidate interview. Verified role searches across all twelve sectors, image responses, navigation and anchor targets. Lint, TypeScript and an isolated Webpack production build passed. Playwright exited before desktop and mobile visual verification.

- 2026-12-08 — Reworked the homepage using Candidzone’s separate audience paths and Meem’s service and enquiry structure. Reused the Talent Bridge brand and illustrative images, moved search to the twelve-sector directory, and grouped career guidance and the example staffing brief into disclosures. Added a direct CV email link and centralised contact details. ESLint and the Webpack production build with TypeScript passed. Playwright verified both journeys, keyboard focus and Escape, search results and the empty state, form validation, reduced motion, links, and images at 320, 390, 768, 1024 and 1440 px. Fixed overflow at tablet widths. Turbopack could not bind its CSS worker port and the design skill’s separate automated gate could not load the local preview.

- 2026-12-08 — Restored the Docker development homepage on port 3000. The container’s anonymous dependency volume lacked `@ui-sdk/react/popover`. Switched the Docker build to `npm ci`, excluded host modules and build artifacts from the image context, and recreated the web service with fresh dependency and build-cache volumes. Confirmed module resolution in the new container and HTTP 200, working navigation and responsive layouts at five widths in Playwright. ESLint passed.

- 2026-12-09 — Redesigned the recruitment homepage after reviewing Adecco, Candidzone, Meem, Robert Half, Michael Page and Allegis Group. Added hero shortcuts and grouped hover menus, expanded all four service descriptions, improved search across the 12-sector directory, and added application steps, employer guidance and six FAQs. Reused existing imagery and kept the vacancy and email workflows grounded in available content. ESLint, the production build and Playwright checks at 320, 390, 768, 901, 1024 and 1440 px passed. Verified both audience journeys, hover and touch activation, keyboard focus and dismissal, directory search, resource links, images, form validation and reduced motion. The Docker preview requires `localhost` for Next.js development assets. A Turbopack worker reported an internal error on the first successful build. Subsequent builds passed cleanly.

- 2026-12-09 — Confirmed that both hero actions fit at 1280 × 720 and on the 390 px touch viewport. The design skill’s copy check passed. Its layout checker flagged the page’s content-sized sections, separate audience navigation groups, text-led sections and custom entrance against its starter template rules. Manual visual and interaction checks passed.

- 2026-12-09 — Replaced the CV email links with an online application that validates candidate details and PDF uploads, saves the full submission in private SQLite storage and shows an application reference. Added a persistent Docker volume and a server-side candidate review and CV retrieval command. Moved job seeker, employer and business staffing sections ahead of the directory and gave all twelve industries distinct photographs. Added six generated Doha workplace images covering finance, legal, marketing, retail, oil and gas, and an employer consultation. ESLint and the production build passed. Playwright verified section order, all images, role search, hover and mobile navigation, and layout from 320 to 1440 px. In isolated storage, confirmed upload, file validation, retry handling and byte-for-byte CV retrieval through the staff command.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
