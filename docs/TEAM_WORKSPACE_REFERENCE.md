# OpusClip Team Workspace: reference notes

Source: https://www.opus.pro/team-workspace (live; inspected at 1440x900 and 390x844 in the built-in browser: DOM geometry and computed styles for every section, screenshots of the hero and every block at 1440). The other five viewports from the brief (1280, 1024, 768, 375, 320) were not captured from the reference; ClipForge's responsive behaviour at those widths follows the shared template used on the sibling pages. Nothing from OpusClip (images, logos, creator names, avatars) is reused.

Route: reference `/team-workspace`; ClipForge `/features/team-workspace`. The Features menu already has "Team workspace" (it pointed at a homepage section) and is repointed.

## Section order and heights (1440, content width 1425, document 7649)

| # | Section | Top | Height |
|---|---|---|---|
| 1 | Hero: H1, input, editor screenshot 1100x695 at x163 | 120 | 1183 |
| 2 | "Used by 20M+ creators and businesses" | 1303 | 442 |
| 3 | Block "Collaborate seamlessly with your entire team" | 1745 | 524 (box 1377x464) |
| 4 | Block "Stay organized with project folders" | 2269 | 666 (box 1377x606) |
| 5 | Block "Brand templates" (+ "Learn more →") | 2935 | 666 |
| 6 | Block "Integrate OpusClip to your workflow via API" | 3601 | 582 (box 1377x522) |
| 7 | Input band | 4183 | 244 |
| 8 | "Clip, edit, post, analyze. All in one platform" (8 cards) | 4427 | 1064 |
| 9 | FAQ "Got questions?" (collapsed, 6 rows) | 5491 | 836 |
| 10 | Final CTA "Post one clip every day for free" | 6327 | 516 |
| 11 | Footer | 6843 | 806 |

There is no number-card row and no "tools/cards" section on this page. Blocks are 1377 wide, radius 20, text column 506 wide.

## Typography (1440)

H1 60px / 500 / 72px / -4.2px, 960 wide (two lines: "Maximize your team's productivity" / "with AI", first words dimmed). Block h2 40px / 600 / 51.2px / -2px, 506 wide. Platform h2 42px / 600 / 46.2px, 660 wide. FAQ h2 40px / 500; CTA h2 40px / 500. Mobile (390): H1 28px / 33.6px, block h2 20px / 25.6px, platform h2 24px / 26.4px.

## Hero

No badge. H1, then the input pill ("Drop a video link or upload a file", white "Get free clips", "or", outlined "Auto-edit"), then a large editor screenshot (dark rounded window, 1100x695): title bar "Block Tower Challenge: $500,000 on the Line!" with Save, Export and a credit count; left transcript with highlighted words; centre a 9:16 preview of two stacked podcast hosts with a caption "IT'S NORMAL TO FEEL FEAR"; right tool rail (Transitions, AI hook, B-Roll, Upload, Music, Brand template); bottom a timeline with a thumbnail strip and waveform. Four live collaboration cursors with name tags sit on it: Anna (blue), Tomas (yellow), Tanya (pink), James (green). The editor is one raster image; the cursors are separate overlays. At 390 the image is 358x226.

## Blocks (visual on the right, text on the left)

1. Collaborate: "Easily set up a team account in under 5 minutes to collaborate with your team members." Visual: a "Create a team" card (title, "Invite people to your team so you can share, edit and collaborate with them. You team members will be able to:", Team name input, dashed "Upload an image (PNG, JPG)" drop box, white "Create a team" button).
2. Project folders: "Keep all your video content neatly organized and easy to find with customizable project folders." Visual: a 9:16 clip of an older man with glasses and a podcast mic with a "Folders" panel overlapping its right edge: Favorites (heart), My project, Scheduled, each with a three-dot menu.
3. Brand templates: "Create reusable brand templates and ensure your team stays on brand with our collaborative video editing tool." plus "Learn more →". Visual: a phone with a "YOUR LOGO" box and a man in a cap, a "Brand templates" panel (Modified template dropdown, "+ Save as new template", 9:16 Preset template 1 (Default)), and below it the same clip restyled with "YOUR OWN BRAND" and a subscribe-and-follow bar.
4. API: "OpusClip can be integrated seamlessly into your workflow via API, so that your team can keep using the tools they're already comfortable with." Visual: a 646x402 flow diagram: video created and stored, CMS/MAM, automatic API ingestion into OpusClip, review generated clips, share with team, automatic archiving to Adobe Premiere Pro or DaVinci Resolve, post using the social calendar to YouTube, X, TikTok, Instagram, Shorts, Facebook, LinkedIn. It is a picture, not code.

## Platform cards, FAQ, CTA

Eight cards as on sibling pages. FAQ (6 rows): How does OpusClip work? / What types of videos can I upload? / Which languages are supported? / Can I add captions? / Is OpusClip free to use? / I have more questions!. CTA: "Post one clip every day for free", "Get free clips every month", "No credit card required." over a wall of clips.

## Mobile (390, document 6068)

Hero 528 (image 358x226); creators 219; blocks 446 / 507 / 561 / 451; input band 156; platform cards 1055; FAQ 543; CTA 168 (shows the heading band only, cropped); footer 1326.

## ClipForge adaptations

- The hero editor is rebuilt as live React (transcript, real clip preview with synced captions, tool rail, timeline with real thumbnails, animated cursors) rather than a screenshot.
- Every block visual is interactive React: invite flow with modal and roles, a folder explorer, a brand template applied across three clips, an animated API flow.
- Plus an extra "Team activity" strip is NOT added; the reference has none.
- All demos are simulated: no emails, no accounts, no API.

## ClipForge measurements (1440, content width 1425) and comparison

| Section | Reference | ClipForge |
|---|---|---|
| Hero | 1183 | 1183 |
| Creators | 442 | 442 |
| Collaborate block | 524 | 530 |
| Folders block | 666 | 666 |
| Brand templates block | 666 | 665 |
| API block | 582 | 665 (see below) |
| Input band | 244 | not built (see below) |
| Platform cards | 1064 | 1078 (shared component) |
| FAQ (collapsed) | 836 | 836 |
| CTA | 516 | 516 |

H1 60px / 500 / 72px, 960 wide, breaking after "productivity" like the reference: identical. Editor picture 1100x695: identical, scaled to 288 wide at 320.

Differences kept on purpose or not fixed:
- API block is 83px taller because the numbered request steps and an illustrative request line sit under the diagram (the brief asked for them; the reference has only the picture).
- The reference's input band (244) between the API block and the platform cards was not built: the hero already holds the same input.
- The hero second button is "Upload files" (a working file picker) where the reference says "Auto-edit".
- The creators heading reads "Built for creators and teams like these (sample profiles)" instead of "Used by 20M+".
- Document is 7327 at 1440 (reference 7649, which includes the input band and an 806px footer).

Method: the reference was measured by DOM geometry; hero and each block were compared by screenshot at 1440 (reference and local viewed side by side in sequence, not pixel-diffed). 390 reference numbers are recorded above; local was checked at 320 only (no page overflow; editor scales; brand and folder panels reflowed after a correction). 1280, 1024, 768, 375 not captured locally. Correction passes: (1) H1 line break, hero padding 60 to 38, brand block clips narrowed (732 to 665), API label overlap; (2) subscribe bar nowrap and folder panel width at phone sizes.

Interactions verified by script in the browser: create team with validation, invite modal with invalid email message, add email with role, send invite and pending state, member role change, new folder, rename, open folder, search, sort, move project, brand apply across three videos, API step chips. No console errors; every video src returned 200.
