# OpusClip help center: reference notes

Source: https://help.opus.pro/docs/article/introduction-to-opusclip (live; DOM geometry, text and a screenshot at 1440x900; a Mintlify documentation site). Route in ClipForge: `/resources/help/docs/introduction-to-opusclip`.

## Layout (1440, document 4974)

- Top bar: logo at the left, a rounded search field "Search... Ctrl K" in the middle (about 480 wide), a black "Dashboard" button and a theme toggle at the right. Below it a tab row: Help Center (active, underlined), Learning Center, API Reference, Agent Opus FAQ, Opus Labs, OpusClip Classic.
- Left sidebar, 288 wide at x32, fixed: group titles at 14px / 600 (Getting Started, ClipAnything, OpusSearch, Submit Your Videos, Recipes, Customize Your Clips, Get Your Clips, Edit Your Clips, Manage Your Clips, Publish Your Projects, Export to XML, Team Workspace, Account Management, Billing and Payment, API & Integration, Other Questions) each followed by link rows; the active article ("Introduction to OpusClip") has a grey filled pill.
- Article column 674 wide at x363: eyebrow "Getting Started", H1 36px / 600, a lead paragraph, a 560x315 video embed, then h2 sections (24px / 600) each with a paragraph and a row of three or more link cards (rounded, 1px border, an icon and a title). Ends with "Was this page helpful? Yes / No" and the previous or next article link.
- Right table of contents, 264 wide at x1129: "On this page" and the h2 titles (Getting Started, ClipAnything, Submit Your Video, Create with Recipe, Customize Your Clips, Get Your Clips, Edit Your Clips, Manage Your Clips, Publish Your Projects, Export to XML, Others); the active one is bold as you scroll.
- Sections of the article: Getting Started (cards Add Your Brand Kit, Add Your Social Accounts, Set Up Your Team Workspace), ClipAnything, Submit Your Video, Create with Recipe, Customize Your Clips, Get Your Clips, Edit Your Clips, Manage Your Clips, Publish Your Projects, Export to XML, Others.

## ClipForge adaptations

The article is rewritten for the ClipForge preview: the product does not have accounts, recipes or publishing yet, so each section describes the planned feature and links to the matching preview page. The embedded video is a stock still with a play button that explains there is no tutorial video yet. A small local library of articles (data-driven) powers the sidebar, search (also Ctrl/Cmd K), breadcrumbs, previous/next and the table of contents.

## ClipForge measurements (1440) and results

Sidebar 320 (content 288 after padding), article text 674 wide, table of contents 264 wide at x1161; H1 36px; 37 articles generated statically from src/data/help-docs.ts with sidebar groups that collapse, breadcrumbs, previous and next, feedback, and search (Ctrl or Cmd K, arrow keys, Enter, Escape). The table of contents highlights the section in view (Publish Your Projects checked). On phones the sidebar is a drawer. A light/dark toggle changes the colors of this page only. No overflow at 390 and 320. Not verified: pixel comparison; the article is shorter than the reference's (4369 against 4974).
