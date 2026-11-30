# OpusClip pricing: reference notes

Source: https://www.opus.pro/pricing (live; DOM geometry, computed styles, text, the full comparison table's rows and one screenshot at 1440x900). Mobile and other widths were not captured; the table's sticky header (`position: sticky`) was noted but its mobile behaviour was not inspected. ClipForge route `/pricing`.

## Sections (1440, document 11331)

| # | Section | Top | Height |
|---|---|---|---|
| 1 | "Choose a plan" (H1 56px / 700), a Monthly / Yearly switch (36x20) with "Save up to 67% with annual billing" in green, three plan cards: Starter, Pro (highlighted, white border, a "1x" pack slider and a "1 pack" select with 15 options) and Business | 120 | 1466 |
| 2 | "Compare all plans" (30px / 600): a table with a sticky header and plan columns Free, Starter, Pro, Business, grouped rows | 1586 | 7573 |
| 3 | "Many creators gained 1 million views from a single video in just days": a looping row of creator cards with a time ("4 days", "6 days", "9 days", "11 days") and a role | 9158 | 846 |
| 4 | CTA "Post one clip every day for free" over a video | 10004 | 516 |
| 5 | Footer | 10520 | |

## Plan cards

Cards about 350 wide, 20px radius, a 1px border, dark; the Pro card is wider and white-bordered. Each shows a title (30px), a subtitle ("For individual creators", "For professional creators, marketers, & teams", "For organizations that need tailored solutions, API, and more"), a struck old price and a green new price per month, a note on billing ("Starter plan only available in monthly", "$114 billed annually"), a CTA ("Start your free trial" with "No credit card required"; "Contact us" for Business), then a feature list with check icons ("Everything in Starter plan, plus:").

## Table rows (group headings): AI clipping, AI captions, AI reframe, AI video editing, Customization & branding, Export & publish, Team collaboration, Analytics, Security, Support, API & integration, with about 85 rows (processing speed, import sources, auto import, copilot, custom clip length, virality score, storage, animated captions, custom fonts, aspect ratios, tracking, text and timeline editing, B-roll, voice-over, speech enhancement, speech cleanup, transitions, music, text overlay, upscaling, dubbing, sound effects, brand kit, intro/outro, brand vocabulary, asset library, export, scheduler, team workspace, seats, collections, permissions, analytics, SSO, MSA, support, API, scheduler API, MCP connector, CMS and Zapier).

## ClipForge adaptations (honesty)

ClipForge has no plans, prices, billing or accounts. The page keeps the structure and the working controls (billing switch, credit-pack select, comparison table, FAQ) but every price is an illustrative number labelled "Preview pricing, not final", every CTA goes to the preview start or the contact form and nothing is purchased. Customer-result cards are invented samples labelled as such. The reference's price figures and its own table cells are not copied.

## ClipForge results (1440 unless stated)

Document 8038 before the last spacing change (reference 11331; the table rows and the cards section were then made taller and not re-measured). H1 56px (56px). Verified in the browser: the billing switch (yearly $8 and $19, monthly $12 and $29), the pack select (5 packs: $145 monthly), CTA notices, 84 table rows with a sticky header and a sticky first column on narrow screens. The reference has no FAQ section, so none was built. No overflow at 1024, 768, 390 and 320. Not done: a side-by-side screenshot comparison and the two correction passes.
