# OpusClip MCP inspiration page: reference notes

Source: https://www.opus.pro/mcp/inspiration and one detail page (https://www.opus.pro/mcp/inspiration/clip-the-moments-your-live-chat-exploded), 1440x900: DOM geometry, text, screenshots of the hero and card grid. Mobile and other widths were not captured. ClipForge routes `/mcp/inspiration` and `/mcp/inspiration/[slug]`.

## Index page (1440, document 3821)

| Section | Top | Height |
|---|---|---|
| Hero: five app tiles (centre one larger, logo), H1 "Everything your agent can build" (64px, 800 wide), paragraph "Copy-ready prompts for every video workflow. Drop one into Claude, Cursor, or Cline — your agent does the rest." | 120 | 479 |
| Grid area: filter radios All / Creator & social / E-commerce / Music / Fitness / Productivity (left), search 384x38 (right), then cards | 599 | 1958 |
| "Install in a few minutes" with the six client tabs | 2557 | 577 |
| Footer | 3134 | 687 |

Cards: 11 workflows. The first two are featured (588x473, a large picture then category, title 18px / 600 and author with a 27px avatar); the rest are 3 columns of 384x340 (picture 384x216), 24px gap. Titles: Turn any longform video into an email newsletter, using the OpusClip and beehiiv MCPs; Add captions to multiple videos in bulk, straight from your computer; Count down to your release with studio session clips; Turn a live shopping replay into one clip per product; Polish every Loom before it goes to a customer; Turn one product video into three language markets; Make every clip match your album art; Label every exercise in your workout clips; Ship a clean, sponsor-safe cut of every clip; Cut an outdated price out of every clip you've made; Turn your best clip into a three-way hook test. Categories: Creator & social, E-commerce, Music, Fitness, Productivity. No pagination or load more. Each card is a link to its own detail page.

## Detail page (document 4424)

Breadcrumb "Inspiration gallery ›", category, H1 (48px, 800 wide), intro paragraph, author with avatar and role, an 800x450 picture, "Run it with your agent" (36px) with the six client tabs and steps, then "What this workflow does", "Why it works", "What you need" (list), "How it works" (five numbered steps), "Try this prompt" (a prompt box with Copy), "Tips" (three bullets), and "What else you can do" (three more cards).

## ClipForge adaptations (honesty)

- Eleven workflows with titles close to the reference's wording and original body text. Authors are invented sample names with initials, not the real people. Pictures are React compositions over local licensed clips. Search matches title, description, category, tags and author together with the category filter.
- The client tabs show placeholder install steps and a command with a placeholder host; nothing connects to any service.

## ClipForge measurements (1440) and results

Index: hero 474 (479), grid 2087 (1958), install 524 (577), document 3830 (3821). Featured cards 588x459 (588x473), regular 384x335 (384x340). 13 workflows are listed (the reference grid shows 11; the two extra are the other templates linked from the MCP page). Data-driven from src/data/mcp-workflows.ts (title, description, category, tags, author, art, and the detail fields); each card links to `/mcp/inspiration/[slug]`, 13 static detail pages. Detail page: category, title, intro, author, picture, "Run it with your agent" tabs, what it does, why it works, what you need, how it works, a copyable prompt, tips, and three more cards; unknown slugs return 404.
Checked in the browser: category radios, search over title, description, category, tags and author, combined (E-commerce gives 3, E-commerce plus "price" gives 2, "chat" gives 1, "Theo" gives 2, nonsense shows an empty state with a clear button); prompt copy on a detail page. No horizontal overflow at 1024, 768, 390, 320 (and the detail page at 320).
Differences: authors are invented sample names with initials (not real people), card pictures are React compositions over licensed clips, body text is original, there is no pagination or load more (the reference has none).
