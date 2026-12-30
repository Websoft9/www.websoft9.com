---
name: websoft9-marketing
description: Compose localized Websoft9 marketing pages with reusable sections.
---

Read `/brand/primitives/internationalization/` and `/marketing/get-started/localization/` in the matching release. Verify the promise, localized destination, image rights and metadata for each market.

Use the approved definition and campaign headline in `/brand/primitives/introduction/`. Follow `/brand/editorial/voice/`, `/brand/editorial/style/` and `/resources/ui-contexts/`. The corresponding MDX files live under `docs/` in the checkout and installation kit. Verify support in the intended release. Reserve `/brand/primitives/values/` for Websoft9 design values. Switch to Product UI before configuration, payment or irreversible operations.

Read approved content and routes first. Require `@fontsource-variable/inter` (or equivalent Inter font files) and import it before `@websoft9/styles/theme.css`. Use a single H1 in Hero, then adapt the documented Feature grid, Pricing, FAQ and CTA reference implementations from `/marketing/sections/` as needed; sections are not distributed as a package or registry item. Wrap in data-w9="marketing". Use a real link for navigation, a button for actions. Bind plans, pricing periods and claims to supplied data. Preserve CMS locale fallbacks, heading order and canonical URLs. Check long English titles, Chinese punctuation, image alt text, mobile stacking and every CTA destination.

Source: https://design.websoft9.com/websoft9-marketing.md (Deckplane release manifest 0.1.0, source commit 541f6aa2db9b0af59a0a0df114d0a6c080434557).
