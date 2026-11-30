# OpusClip Brand Templates: reference notes

Source: https://www.opus.pro/brand-templates (live; inspected at 1440x900 and 390x844, scrolled top to bottom, screenshots of every section). Page width 1425 at 1440 (scrollbar). Same template family as the Captions, Calendar and AI Reframe pages. Nothing from OpusClip (video, images, logos, creator names) is used. Note: the reference creators strip says "Used by 20M+"; the brief said 16M+; ClipForge uses neither (its strip is labelled sample profiles).

Route: reference `/brand-templates`; ClipForge `/features/brand-templates`. The Features menu gains "Brand templates" (the existing "Brand template" entry pointed at a homepage section).

## Section order and heights (1440, document 9017)

| # | Section | Top | Height | Padding |
|---|---|---|---|---|
| 1 | Hero: H1, paragraph, input, three branded clips | 120 | 980 | 98 / 42 |
| 2 | Three number cards (5min, 1.6X, 60%) | 1100 | 292 | 42 / 80 |
| 3 | "Used by 20M+ creators and businesses" | 1392 | 442 | 80 / 130 |
| 4 | Block "On-brand video editing templates for every platform" | 1834 | 783 | 30 / 30 |
| 5 | Block "Stand out with custom brand assets" (4 tabs) | 2617 | 666 | 30 / 30 |
| 6 | Block "Make every clip on brand in 1 click" | 3283 | 666 | 30 / 30 |
| 7 | Input band | 3949 | 244 | 90 / 90 |
| 8 | "Create stunning videos fast with easy-to-use video editing templates" (4 cards) | 4193 | 846 | 130 / 80 |
| 9 | "Clip, edit, post, analyze. All in one platform" (8 cards) | 5039 | 1064 | 130 / 80 |
| 10 | FAQ "Got questions?" (12 rows) | 6103 | 1592 | 80 / 160 |
| 11 | Final CTA over a wall of clips | 7695 | 516 | 141.5 / 141.5 |

There is no API/MCP section on this page.

## Typography (1440)

H1 60px / 500 / 72px / -4.2px, 639 wide (2 lines). Number cards: figure 46px / 700, label 18px grey. Block h2 40px / 600 / 51.2px / -2px, 506 wide, lime eyebrow with icon (Virality, Customization, Ease of use). Tab labels 18px / 400. Cards-section h2 42px / 600 / 46.2px, 660 wide; card h3 20px / 700. FAQ h2 40px / 500; question 24px / 600 / 36px. CTA h2 40px / 500. Mobile: H1 28px, h2 20px (24px for the section headings).

## Hero

H1 "One-click video editing templates for your brand"; paragraph "Our brand templates feature lets you apply your fonts, colors, and logos across every video so that your brand shows up consistently and professionally every time. Now you can make every clip on-brand automatically."; input pill with white "Get free clips", "or", "Auto-edit"; three looping branded clips in a row at y642: a 191x340 vertical (two stacked TV hosts in a white glass frame with a lower-third), a 598x340 landscape (a woman speaking, a red "SUBSCRIBE" button with a bell top right, caption "WELCOME TO EPISODE 4" with the 4 in yellow), a 340x340 square in a colourful orange, pink and teal frame (a man speaking, a logo badge, pink-highlighted captions, a "SUBSCRIBE AND FOLLOW" bar with YouTube and Instagram marks). The whole row (122 to 1303) scales on phones (it is 358 wide at 390).

## Number cards

Clock 5min "Set up a template"; star 1.6X "More brand recognition"; eye 60% "More engagement". A bright border moves card to card.

## Blocks (1377x606, radius 20, text 506, visual about 553)

1. On-brand templates for every platform: a dashed circle with platform marks around (X, Instagram, LinkedIn, YouTube Shorts, Facebook, TikTok, YouTube) and three tiles of one bald man speaking in different brand styles: vertical with yellow caps "TO GET STARTED" and a "FOLLOW" strip, square with a white caption pill, wide with pink caps and a subscribe badge. Text: "Choose from 9:16, 16:9, 1:1, and various layouts to create templates for video editing that match your platform and audience. From YouTube Shorts to Instagram Reels and TikTok, our video editing template options help every brand stand out."
2. Custom brand assets: tab list (Graphic overlay, Custom font, Intro/outro cards, Brand vocabulary); a blue-framed phone with a "YOUR LOGO" box, caption "CUSTOM BRAND TEXT STYLE" (BRAND in yellow) and a red subscribe bar, beside a panel "Graphic overlay": Choose file, Text overlay, Logo.png, background.png.
3. Make every clip on brand in 1 click: a phone with a logo and a man in a cap, a "Brand templates" panel: dropdown "Modified template", "+ Save as new template", presets "9:16 Preset template 1 (Default)" and "16:9 Preset template 2". Text: "Set up your default video editing template for your brand, and we'll automatically apply it to all projects. No manual adjustments, no rework. Stay on brand and save hours with our smart templates for video editing."

## Four cards

Look professional without design skills / Smart templates that match your content / Publish faster with platform-ready templates / No complex software or editing experience needed. Dark cards (4 columns) with a picture (editor with a caption; editor timeline; a collage of branded clips; two clips with a sync icon), 20px/700 title and a grey paragraph.

## Platform cards, FAQ, CTA

Eight platform cards as on the other pages. FAQ rows (12): What makes OpusClip's brand templates feature and video editing templates the best? / How do templates for video editing save time? / Can beginners use video editing template features effectively? / What types of content work with OpusClip's video editing templates and brand templates feature? / Do the video editing templates work across different platforms? / How does OpusClip work? / What types of videos can I upload? / Which languages are supported? / How to add a brand template / How many brand templates can I set up? / Is OpusClip free to use? / I have more questions! CTA "Post one clip every day for free".

## Motion

Branded clips loop with caption words highlighting; platform marks float; tabs cross-fade; scroll reveals; FAQ expand; wall clips loop.

## Mobile (390)

Document 7553; H1 28px; input stacks; the hero trio scales to 358 wide; cards stack.

## ClipForge adaptations

- Real licensed clips (SOURCES.md) with branded overlays built in React: logo box, caption looks, subscribe buttons, lower thirds, intro and outro cards, font and vocabulary panels. Interactive where the reference is a picture: tabs change the panel and the clip's caption, presets restyle the clip, a vocabulary box highlights words.
- The numbers are labelled goals, not measured results. Nothing renders or exports.

## ClipForge measurements (1440 wide, content width 1425) and comparison

| Section | Reference | ClipForge |
|---|---|---|
| Hero | 980 | 977 |
| Number cards | 292 | 292 |
| Creators | 442 | 442 |
| Platforms block | 783 | 780 |
| Brand assets block | 666 | 666 |
| One-click block | 666 | 666 |
| Input band | 244 | 244 |
| Four cards | 846 | about 846 (836 before the last gap tweak) |
| Platform cards | 1064 | 1078 (shared component) |
| FAQ | 1592 | 1592 |
| Final CTA | 516 | 516 |

H1 60px / 500 / 72px, 639 wide: identical. At 390: no horizontal overflow, H1 28.9px, hero trio 358 wide (same as the reference). Mobile document is much longer than the reference (13.5k vs 7.5k) because the shared platform-cards, number-card and FAQ components stack at full height; this is the largest remaining difference.

Method note: the browser pane captures only part of a 1440 viewport, so 1440 was compared by measurement (DOM geometry against the reference numbers above), and 390 and 800-wide views by screenshot. Correction passes: (1) input band 320 to 244 (notes removed), hero 1001 to 977, four-cards 926 to 846; (2) duplicate React key in the number cards ("More" twice) fixed; impure `Date.now` key removed.

Demos are scripted, nothing renders or exports: platform ring, four asset tabs (logo upload, text overlay, font stacks and font upload, intro/outro preview, brand words), template presets with a 7-step apply animation. The reference creators strip says 20M+; ClipForge shows labelled sample profiles instead.
