# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install         # install dependencies
npm run dev          # start Next.js dev server on http://localhost:3000
npm run build        # production build (.next/)
npm run start         # serve the production build
```

## Architecture

This is a **Next.js 14 (App Router) + React 18 + Tailwind CSS** project. There is no CDN/Babel-in-browser setup — everything compiles through Next's normal build pipeline.

### Routes

- `/` (`app/page.jsx`) — renders `components/App.jsx`: the home page. Also emits `ProfessionalService` + `FAQPage` JSON-LD.
- `/option-1` to `/option-4` (`app/option-N/page.jsx`) — four designs for a new home page, for the owner to choose from. They are `noindex` and not in the sitemap. Code is in `components/options/`: `One.jsx` (3D factory model with three.js: `factory.js`, `FactoryTour.jsx`), `Two.jsx` (a planner that really calculates: `plan.js`, `PlanDemo.jsx`, `OrderDemo.jsx`), `Three.jsx` (one day of an owner: `DayStory.jsx`, `Skyline.jsx`, `Street.jsx`), `Four.jsx` (the professional one: same look, header, footer, and dark mode as `/products`, built with Tailwind classes; `four.module.css` holds the rest; `Slider.jsx` is the slider of the original home page plus a DaySpark slide, with a screen for each slide in `SliderScreens.jsx`; WhatsApp is green, the website blue, DaySpark gold, and factory slides red; `Backdrops.jsx` has the line drawings behind the sections. The owner wants very little black: keep it for text and the footer, under 15% of the page. Project pictures are in `public/home/light/`, made with `models.js` and a light floor). Shared text is in `data.js`, shared header, footer, and design switch in `Parts.jsx`. Options 1 to 3 have one theme only (no dark mode). When one is chosen: render it from `app/page.jsx`, then remove the others, `OptionBar`, and the `/option-N` routes.
- `/custom-software-solutions` (`app/custom-software-solutions/page.jsx`) — the improved home page, live at its own URL (linked from the footer) until it replaces `/`. Renders `components/NewHome.jsx`; emits `Service` + `FAQPage` JSON-LD. Its reasoning and the steps to switch it over are in `docs/website-analysis.md`.
- `/privacy` (`app/privacy/page.jsx`) — what the site collects. Update it when a form, the chat, or Analytics starts collecting something new.
- `/technical-overview` (`app/technical-overview/page.jsx`) — the technology we work with. Only list technologies and safeguards that a real project uses.
- `/case-studies` (`app/case-studies/page.jsx`) — index of all case studies, links to each detail route. Emits `BreadcrumbList` JSON-LD.
- `/case-studies/[slug]` (`app/case-studies/[slug]/page.jsx`) — one statically generated page per case study (`generateStaticParams`), each with its own `generateMetadata` (title/description/canonical/OG) and `BreadcrumbList` + `Article` JSON-LD. Renders `components/CaseStudyArticle.jsx` with data from `getCaseStudy(slug)`.
- `/dayspark`, `/dayspark/features`, `/dayspark/faq` — the DaySpark app's own pages. Plain HTML in `public/dayspark/`, mapped by `rewrites()` in `next.config.mjs` and listed in `app/sitemap.js`. Don't edit them here: they are built in the `vpi-alarm` repo with `python website/build.py <this repo>/public/dayspark`.
- `/seo-tracker` — the owner's private 30-day SEO tracker, behind a password. Not linked from any page, `noindex`, and not in `app/sitemap.js`: keep it that way. Plain HTML, CSS and JavaScript in `public/seo-tracker/` (so it has no site header, chat, or analytics), mapped by `rewrites()` in `next.config.mjs`. The Upload plan button replaces the whole plan from a JSON file (the server keeps a copy of the old one). Its API is `app/api/seo-tracker/`, with sign-in in `lib/seo-tracker/api.js` and storage in `lib/seo-tracker/store.js`. All data is in one JSON file, `data/seo-tracker.json` (not in git), created from `lib/seo-tracker/plan.js` on first use. On the server `/app/data` is the Docker volume `seo-tracker-data`. Needs `SEO_TRACKER_PASSWORD` (12 characters or more) when the server runs, otherwise it stays closed. This repository is public: never commit the data file or the password.

The live homepage shows short project cards from `components/liveHomeData.js` (`/case-studies` uses `portfolioSummary` in `components/siteData.js`), linking to each dedicated route. The full case-study detail (problem/risk/solution/before-after/outcomes) lives **only** on `/case-studies/{slug}`, to avoid duplicate-content SEO issues and give each industry its own shareable URL.

### Shared components

- `app/layout.jsx` — root `<html>`/`<body>` shell, `next/font/google` (Manrope/Sora, self-hosted, no external font request), global `metadata` (title template `%s | VP Informatics`, OG, Twitter, robots, canonical).
- `app/globals.css` — Tailwind directives plus the site's custom CSS: keyframe animations (`fadeIn`, `marquee`, `gradient`), and the light/dark theme system.
- `components/SiteHeader.jsx` — nav bar, theme toggle, mobile menu. `'use client'`, owns its own `theme`/`isScrolled`/`mobileMenuOpen` state (reads/writes `localStorage('vp-theme')` and toggles `document.body` classes) so it's reusable, unmodified, across the homepage and every case-study page. All internal links use absolute paths with hash (`/#outcomes`, not `#outcomes`) so they resolve correctly from any route.
- `components/SiteFooter.jsx` — footer, shared the same way (server-safe, no state).
- `components/CaseStudyArticle.jsx` — the full case-study article markup (problem/risk/solution/before-after/outcomes/relevant/CTA), parameterized by a `project` object; used only by `/case-studies/[slug]`.
- `components/App.jsx` — the live home page. Its FAQ, work table and project cards come from `components/liveHomeData.js`, so changes to `siteData.js` do not change it. The owner asked to keep it as it is.
- `components/root/` — a red and black home page design that is not used at `/` (saved in git history). Option 4 uses its `EnquiryForm.jsx` and `Scenes.jsx`.
- `components/NewHome.jsx` — the improved home page. A server component that puts together the sections in `components/home/`: `Untangle` (the opening thread, a range input), `Portfolio` (five projects, each in the material of its trade, with `Carton`, `MachineHeads`, and `Screens`), `Proof` (results and account book), `Offer` (process and products). `home.module.css` holds the red thread, colours, and type, and is also used by `/technical-overview`; `font.js` loads Anek Latin. Each project section keeps its own colours in dark mode. Nothing may keep moving on its own. Readers are often not fluent in English: short sentences, common words, no idioms. In `ContactForm.jsx` the first value of each `challenges` pair is what the webhook receives, the second is only what the visitor reads. `ContactForm.jsx` is the letter-style form (same webhook as the homepage form, no forced WhatsApp redirect).
- `components/Testimonials.jsx` — shows `testimonials` from `siteData.js`, and nothing while there are none. Only real quotes, published with permission.
- `components/SvgIcon.jsx` — inline icon set (no icon library).
- `components/VPLogo.jsx` — logo `<img>` (Google Drive–hosted) with a text-based fallback on load error.
- `components/AnimatedSection.jsx` — `IntersectionObserver`-based scroll-reveal wrapper (`opacity-0 translate-y-10` → `opacity-100 translate-y-0`).
- `components/siteData.js` — single source of truth for `siteUrl`, `logoUrl`, `orgData`, `navLinks`, `faqData`, `businessCards`, `portfolioSummary`, and `caseStudies` (+ `getCaseStudy(slug)`). Imported by both the UI components and the JSON-LD/metadata in `app/**`, so visible content and structured data can't drift apart. Hero slides stay inline in `App.jsx` since they contain JSX and aren't needed elsewhere.

### Theme system

Dark/light mode toggles a `theme-dark` / `theme-light` class on `document.body` (set in `components/SiteHeader.jsx`, persisted to `localStorage('vp-theme')`). All dark-mode overrides are plain CSS in `app/globals.css` targeting `.theme-dark`-prefixed Tailwind class selectors — **not** Tailwind's `dark:` variant.

### Content data

Edit `components/siteData.js` for footer/nav links, FAQ and work table (all pages except `/`), and case-study content. The live home page text is in `components/liveHomeData.js` and `components/App.jsx`. A new work table row also needs an icon with the same title in `workIcons` in `components/root/Scenes.jsx` (Option 4).

### Styling conventions

- All styling via **Tailwind utility classes** inline on JSX elements
- Dark mode via **CSS class overrides** in `app/globals.css` (not Tailwind's `dark:` variant) — targets `body.theme-dark .bg-white`, etc.
- Custom classes: `.animate-fadeIn`, `.marquee-track`, `.marquee-wrap`, `.logo-shell`, `.footer-logo-shell`, `.theme-toggle-btn` — defined in `app/globals.css`
- Responsive breakpoint: `xl:` for nav (1280px), `lg:` for most grid layouts, `md:` for card grids
- Color palette: `red-600` (accent/CTA), `slate-950` (dark panels), `slate-50`/`slate-100` (alternating section backgrounds)

### Contact / form

The Option 4 form (`components/root/EnquiryForm.jsx`; the live home page has its own in `App.jsx`) POSTs to an external automation webhook (`https://automation.vpinformatics.in/webhook/ContactUsWeb`) with the form fields plus `page_url`/`submitted_at`. It has client-side spam protection: a `website` honeypot field (visually hidden off-screen, real users never fill it) and a simple `a + b` arithmetic CAPTCHA, both checked before the request fires. Success shows a confirmation state for 5s; failure shows an inline retry message. In `challenges`, the first value of each pair is what the webhook receives; the second is only what the visitor reads. After sending, the page opens WhatsApp with the details filled in. There's also a fixed WhatsApp floating action button (bottom-right) linking to `wa.me/919664743159`.

### SEO

- Every page's `metadata`/`generateMetadata` sets its own title (via `layout.jsx`'s `%s | VP Informatics` template), description, canonical, Open Graph, and Twitter tags. When adding per-page OG/Twitter titles, remember they are **not** auto-templated like `<title>` is — append `| VP Informatics` explicitly if you want the branded suffix in social previews (see `app/case-studies/[slug]/page.jsx`'s `socialTitle`).
- `app/sitemap.js`, `app/robots.js`, `app/manifest.js` are Next.js metadata-route conventions — edit these directly, don't hand-write `public/sitemap.xml` etc. `sitemap.js` must list the homepage, `/case-studies`, and every entry in `caseStudies`.
- `app/icon.png`, `app/apple-icon.png`, `app/opengraph-image.png` are **static PNGs generated by `scripts/gen-assets.js`** (downloads the real logo from `logoUrl` in `siteData.js`, crops the "VP" monogram out of the wide lockup, composites it onto a white tile for the icons and a dark-gradient card with the hero headline for the OG image), picked up automatically by Next's file-based icon/OG-image convention. They're static files rather than `next/og`-generated routes because `next/og`'s `ImageResponse` currently crashes at build time on Windows (a `@vercel/og` bug building a `file://` URL for its bundled default font/wasm — reproducible with any `next/og` usage, not specific to this project's code). Re-run `node scripts/gen-assets.js` after logo or OG-copy changes; keep output dimensions at 32×32 / 180×180 / 1200×630.
- `app/layout.jsx` conditionally adds `metadata.verification.google` from `process.env.GOOGLE_SITE_VERIFICATION` — omitted from `<head>` entirely if the env var is unset, so it's safe to leave unconfigured until a GSC property exists.
- `components/Analytics.jsx` conditionally loads GA4's `gtag.js` via `next/script` from `process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID`; renders `null` if unset. Mounted once in `app/layout.jsx`. The ID is set in the `Dockerfile`, so only the production build counts visits. Enquiries are events: `generate_lead` (each form, after the webhook accepts it), `whatsapp_click` and `phone_click` (`components/ContactClicks.jsx`), and `chat_start`; send them with `trackEvent` from `lib/analytics.js`. Never send a name, email, phone number, or message to Analytics, and never put one in a link's address.
- Structured data: the home page describes the business (`@id` = `businessId` in `siteData.js`) and the `WebSite` name; product pages emit `Service` (with the price when the page shows one) and case studies emit `Article`, both pointing to `businessRef`. Only describe what a visitor can see on the page. Case studies have no dates in the data because the page shows none.
- `app/not-found.jsx` is the 404 page. The `[slug]` routes set `dynamicParams = false`, so an unknown product or case study gets that page with status 404.
- `www.vpinformatics.in` is redirected (301) to `vpinformatics.in` by `redirects()` in `next.config.mjs`, not by a server setting.
- A page that sets its own `openGraph` must also pass `siteName: 'VP Informatics'`, or its shared links have no site name. Never put the phone number in a name.
- Every slide of the home page is in the HTML the server sends, and only the first slide has the `<h1>`. Keep it that way: the page then has one fixed heading, and search engines can read all the slides.
- `metaTitle` and `metaDescription` (on entries in `caseStudies` and `products`) are what Google shows; `title` is the heading on the page. Start `metaTitle` with the words buyers search for, and keep it under 60 characters with ` | VP Informatics`; keep `metaDescription` under 155. Say only what the page shows, and give each page its own topic (the home page is "manufacturing software company", `/custom-software-solutions` is "custom software for manufacturers").
- Adding a new case study: add an entry to `caseStudies` in `components/siteData.js` (and to `portfolioSummary` for the `/case-studies` card, and `portfolioSummary` in `liveHomeData.js` for the live home page) — the `/case-studies/[slug]` route, its metadata, breadcrumb JSON-LD, and `sitemap.xml` entry are all derived from that array automatically. Optional fields: `metaTitle`, `metaDescription`, `clientUrl`, and `headings` / `cta` overrides (see the `giftism` entry).
- A page that sets its own `openGraph` or `twitter` must pass `images: socialImages` (from `siteData.js`), otherwise its shared links have no preview image.
- In visible text, the `giftism` project is called "Corporate gifting", not by the client's name (the frozen `/custom-software-solutions` still names it).
- Never link to the Giftism admin sign-in page or write its address in this public repository.
- Footer-only links live in `exploreLinks` in `siteData.js`. `SiteHeader` takes optional `links`, `cta`, and `plain` (sentence case) props for a page with its own sections.
