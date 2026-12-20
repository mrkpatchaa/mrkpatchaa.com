# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The owner comes first: the site is a learning notebook, and writing on it is a way to learn. Readers are welcome, in this order of everyday use:

- **Developer peers** read the articles and the weekly reading digests, and use the open-source projects.
- **Product users** find the owner's commercial apps (Snowlan, Assigamé) from the Projects page and click through to them.
- **Clients and employers** look the owner up to see what they write and build before they get in touch.

## Product Purpose

mrkpatchaa.com is Médédé Raymond KPATCHAA's personal site and blog, live since January 2019 under the title "a learner's blog". It holds articles, weekly digests of links read that week, a Projects page (commercial products and open source) and an About page.

Its main job is a steady presence online. Regular readers are good to have. Traffic numbers are not a goal, and no page is built to maximise a metric.

## Positioning

A working developer's own record of what they learn and build, written plainly by the person who did the work. The weekly digests show what the owner actually reads, so they cannot be copied from a generic list.

## Operating Context

- Articles and digests are written as GitHub issues in the `mrkpatchaa/mrkpatchaa.com` repository (milestone 1, by label). The site reads them at build time.
- The digest scripts (`scripts/create-week-digest.mjs`, `scripts/add-link-to-week-digest.mjs`, run by GitHub Actions) create the week's digest issue and add links to it.
- Readers can follow by RSS (`/feed.xml`). The footer links to GitHub, LinkedIn and X. The layout serves desktop and phone.

## Capabilities and Constraints

- Next.js with `output: 'export'`: a fully static site, deployed to GitHub Pages at mrkpatchaa.com (`.github/workflows/deploy.yml`). There is no server at runtime, so no forms, accounts or runtime APIs.
- Images are unoptimized (`images.unoptimized`), so every image ships at the size it is committed.
- Issue bodies render as raw HTML (`lib/markdownToHtml.ts`, `sanitize: false`). Code that writes issue bodies must escape them (see AGENTS.md).
- Features: articles, digests with a yearly archive, Projects, About, ⌘K search over articles, digests and projects, a light/dark theme toggle, and RSS.
- Content language is English.
- Commercial products show no technology list. Open-source projects show their technologies and source link.

## Brand Commitments

- Name: Médédé Raymond KPATCHAA, handle mrkpatchaa. Site title: "Médédé Raymond KPATCHAA, a learner's blog".
- Voice: plain and modest. Short, factual, first-person sentences. No hype, no self-promotion, no invented claims.
- Assets: the MRK wordmark (`public/assets/mrk.svg`), the portrait (`public/mrk.png`, also the default social image) and the product icons (`public/assets/projects/`).

## Evidence on Hand

- Real content: the articles and weekly digests (GitHub issues since 2019), the About text (the `about` issue), and the project list in `lib/projects.ts`.
- No testimonials, client list, case studies, press or traffic figures exist. Do not invent them.

## Product Principles

1. The writing is the product: chrome and decoration stay out of its way.
2. Plain and true over impressive: state what was learned or built, not how good it is.
3. Presence over performance: the site should be up, current and easy to read, not tuned for numbers.
4. Products and open source are both shown honestly: commercial apps keep their internals private, and open-source work shows its stack and source.

## Accessibility & Inclusion

No standard has been set beyond the current site: keyboard focus rings, 44px touch targets on controls, a skip link, light and dark themes, and reduced-motion support.
