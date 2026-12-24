# Decision log

Each entry records what was decided, why, the evidence, and what is still uncertain.
**Strength** says how far to trust it: *Evidence* (a source or observation supports it directly), *Proxy* (related data, not the exact question) or *Judgement* (a reasoned choice).

## 1. Design for desktop first, then adapt to mobile

- **Date:** 2026-12-24
- **Strength:** Proxy
- **Decision:** Design the improved step for desktop first. It must still work at mobile sizes, which the brief requires.
- **Options considered:** desktop first; mobile first.
- **Why:** Setup is where a new workspace starts, and the available evidence places that work on desktop.
- **Evidence:**
  - Semrush estimates 97.1% to 100% desktop traffic to respond.io in each of its top five countries, October 2026. [Source](https://it.semrush.com/website/respond.io/overview/)
  - In a study of 120 brands, desktop was 76.4% of sessions across the SaaS sites (72.3% on the typical SaaS site), January 2023 to June 2026. Tablets were excluded. [Source](https://www.siegemedia.com/research/mobile-vs-desktop-traffic-share)
  - The respond.io mobile app has no access to channel or workspace settings, and the help page says setup is best done on the web app. [Source](https://respond.io/help/mobile-app/mobile-app-overview)
- **Still uncertain:** These figures count visits, not sign-ups. No public data on new users by device was found, so this is an assumption to check in product analytics.

## 2. Focus on an owner or manager, not an agent

- **Date:** 2026-12-24
- **Strength:** Evidence for the role; Judgement for the scenario
- **Decision:** The target user is an impatient owner or manager of a small team who already sells through WhatsApp or Instagram and asks, "Will this help my daily work?"
- **Options considered:** anyone who handles customers daily (the first idea); an owner or manager.
- **Why:** The person who sets up the workspace is the one who meets onboarding. Agents mostly join later to reply to customers.
- **Evidence:** respond.io describes its onboarding checklist as being for Owners and Managers. [Source](https://roadmap.respond.io/changelog/revamped-onboarding-experience)
- **Still uncertain:** Team size, impatience and prior chat-app experience are scenario assumptions, not research findings. respond.io's mobile page describes its users as mid-market B2C teams, which may be larger than the small team assumed here. [Source](https://respond.io/mobile-app.md)

## 3. Record the first run before exploring the product

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** Record the first sign-up through to the Inbox, with spoken thoughts, before looking around the product.
- **Options considered:** explore first and record a clean run later; record the real first run.
- **Why:** Confusion can only be observed honestly once. A second run hides the hesitation Task 1 asks for.
- **Still uncertain:** One person's run shows where problems can happen, not how often they do.

## 4. Use React, Vite and Storybook, deployed as one site

- **Date:** 2026-12-24
- **Strength:** Judgement
- **Decision:** Build with React, TypeScript, Vite and Storybook. One Vercel project serves the prototype at `/` and Storybook at `/storybook`.
- **Options considered:** plain HTML and CSS; separate Vercel projects for the prototype and Storybook; one combined project.
- **Why:** Typed props give other teams and AI tools a clear contract for each component. One deployment keeps the prototype and Storybook on the same version.
- **Trade-off:** If either build fails, neither is updated.
