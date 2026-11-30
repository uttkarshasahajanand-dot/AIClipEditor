# OpusClip MCP page: reference notes

Source: https://www.opus.pro/mcp (live; DOM geometry, computed styles, text, screenshots of the hero, bento, tools and prompts sections at 1440x900; every client tab clicked and read; every FAQ row opened). Mobile and other widths were not captured. ClipForge route `/mcp`.

## Section order and heights (1440, content width 1425, document 7782)

| # | Section | Top | Height |
|---|---|---|---|
| 1 | Hero: eyebrow MODEL CONTEXT PROTOCOL, H1 "Video MCP for any agent" (64px / 686 wide), paragraph, client panel | 120 | 728 |
| 2 | "Clip and edit from any agent": five bento cards (two large, three small) | 848 | 1125 |
| 3 | "Six tools your agent can call": big picture left, list right | 1973 | 744 |
| 4 | "Try it with one prompt": three prompt cards with "Copy prompt" | 2717 | 478 |
| 5 | "What people are building": three workflow cards 384x340, "View all templates" | 3195 | 703 |
| 6 | "Best video MCP servers": comparison table | 3899 | 648 |
| 7 | "Trusted at scale": three figures | 4546 | 476 |
| 8 | CTA "Connect your AI agent to video clipping and editing", "Connect now", "View documentation" over a video | 5023 | 568 |
| 9 | FAQ "Got questions?": 12 rows | 5591 | 1504 (all rows open when measured) |
| 10 | Footer | 7095 | 687 |

## Hero client panel

A 1008-wide dark rounded panel (around x216) holding six tab buttons, 38px high: Claude, Claude Code, ChatGPT Desktop App, ChatGPT Browser, Cursor, VS Code (each with a small brand icon); VS Code is the default. Below, a numbered list of three steps and a link or button: Claude / Claude Code: "Open Customize in your client and select Connectors" / "Find OpusClip and click Add" / "Sign in with your OpusClip account in the OAuth window", button "Add to Claude in 1 click", link "Read the documentation". Cursor: "In Cursor, open Customize in the left panel" / "Search for OpusClip and click Add" / "Sign in...", "Add to Cursor in 1 click". ChatGPT Desktop and Browser: Plugins in the sidebar, search, click +, Connect and sign in; "Open in ChatGPT app" / "Add to ChatGPT in 1 click". VS Code: "Open Extensions ⇧⌘X → search @mcp opusclip" / "Pick the opus-pro entry" / "Install → OAuth sign-in". Backdrop: the same looping dark video as the API page.

## Content

Bento: "The video MCP server" (a clip and a prompt "Use OpusClip to turn this video into 10 viral clips"), "For developers and agent users" (a clip and a prompt "Find the best moment in this podcast and translate it to Spanish."), "2-minute setup" (sign-in chip), "Free to start" ("Start for Free" button), "Works in Claude, Cursor, ChatGPT, VS Code" (four app tiles). Tools: Clip viral moments / Caption / Reframe / Edit / Repurpose / Schedule, one line each; the active row is white, the others dim; the picture changes. Prompts: CLIP "Turn this YouTube video into 10 viral clips.", REFRAME AND CAPTION "Reframe my webinar to 9:16 and caption it.", FIND VIRAL MOMENTS "Find the best moment in this podcast and translate it to Spanish.". Building: three of the inspiration workflows. Table: five rows by four columns (clipping intelligence, OAuth, free tier, clients). Trusted: three figures. FAQ: twelve questions (what is it, what is a video MCP, install, clients, API key, tools, free, clipping vs generation, vs other MCPs, rate limits, privacy, own agent).

## ClipForge adaptations (honesty)

- ClipForge has no MCP server. Client tabs work and show steps, but the install command and JSON use a placeholder host (`mcp.clipforge.example`) and the primary buttons show a notice instead of linking out. Prompts copy for real.
- Figures, comparison rows naming other companies, tool counts, pricing, privacy and rate-limit statements are rewritten as plans or as category descriptions; nothing is claimed that does not exist.

## ClipForge measurements (1440) and results

Heights: hero 860 (728), bento 1104 (1125), tools 744 (744), prompts 478 (478), building 710 (703), table 674 (648), figures 464 (476), CTA 568 (568), FAQ 1313 collapsed rows opened one at a time (reference 1504 with all open); document 7659 (7782). The hero is 132px taller because the default VS Code tab shows a config box. No horizontal overflow at 1024, 768, 390, 320 (1280, 430 and 375 not measured for this page).
Checked in the browser: six client tabs (arrow keys too) each show their own steps; Claude Code shows a copyable command (copies `claude mcp add --transport http clipforge https://mcp.clipforge.example/mcp`), Cursor and VS Code show a copyable JSON config; the action buttons show a "Preview only" notice; three prompts copy their exact text and show "Copied"; the six tools switch the picture (click, arrows, and an automatic step while on screen until you choose); twelve FAQ rows open.
Differences: the comparison table describes categories of tool (no named competitors) and ClipForge's row says "planned"; figures are labelled goals; hero backdrop is a dimmed licensed clip, not the reference's video; the 5-tile app row uses monograms instead of brand logos.
