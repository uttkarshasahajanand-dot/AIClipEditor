# OpusClip Calendar: reference notes

Source: https://www.opus.pro/calendar (live; inspected at 1440x900 and 390x844, scrolled top to bottom, screenshots of every section). Page width 1425 at 1440 (scrollbar). The page uses the same template as the AI B-Roll and Captions pages already in ClipForge (blocks, platform cards, API/MCP, FAQ, final CTA) with scheduler content. Nothing from OpusClip (video, images, logos) is used.

Route: the reference is `/calendar`. ClipForge keeps feature pages under `/features/`, so this page is `/features/calendar`, linked from the Features menu item "Social scheduler".

## Section order and heights (1440, document height 8945)

| # | Section | Top | Height | Padding |
|---|---|---|---|---|
| 1 | Hero header: headline, line, input, calendar app | 120 | 1216 | 98 / 42 |
| 2 | "Used by 20M+ creators and businesses" strip | 1336 | 442 | 80 / 130 |
| 3 | Block "Publish and schedule to all social media platforms" | 1778 | 783 | 30 / 30 |
| 4 | Block "Content calendar to keep all your social posts organized" | 2561 | 666 | 30 / 30 |
| 5 | Input band (24px heading would not appear: input + notes only) | 3227 | 244 | 90 / 90 |
| 6 | Block "AI writes captions & adds trendy hashtags" | 3471 | 534 | 30 / 30 |
| 7 | Block "Easily track posts impact with analytics" | 4005 | 714 | 30 / 30 |
| 8 | "Clip, edit, post, analyze. All in one platform" (8 cards) | 4719 | 1064 | 130 / 80 |
| 9 | "Also available via API and MCP" | 5783 | 765 | 80 / 80 |
| 10 | FAQ "Got questions?" (8 rows) | 6547 | 1076 | 80 / 160 |
| 11 | Final CTA over a looping wall of clips | 7623 | 516 | 141.5 / 141.5 |
| 12 | Footer | | | |

## Typography (1440)

H1 60px / 500 / 72px line / -4.2px tracking, 960 wide ("Schedule a month's posts to all platforms in 10 minutes", white); line 20px grey "One stop to create, edit and schedule all your videos." Block h2 40px / 600 / 51.2px / -2px, 506 wide. Platform h2 42px / 600 / 46.2px, h3 20px / 700. API h2 48px. FAQ h2 40px / 500, question 24px / 600 / 36px. CTA h2 40px / 500. Mobile: H1 28px, block h2 20px.

## Hero

Input pill (link field, white "Schedule post now" button), "or", "Upload files", then the notes (supported sources, languages). Under it a calendar application, about 1170 wide, rounded 16px, dark (#0d0d0f-ish) with a 1px border:
- Header "March 2024" centred with previous and next arrows.
- Weekday row Sunday to Saturday; five week rows of cells with day labels (Feb 25, Feb 26, Feb 27 ... Mar 1; "• Mar 5" marks today). Adjacent-month days are dimmed.
- Scheduled posts are small cards inside the cells: a red YouTube icon and handle ("opusclip"), a clock with the time (10:00 AM, 09:00 AM, 05:00 PM, 03:00 PM), and a two-line description.
- A floating platform list overlaps the left edge: All Platforms, YouTube, TikTok Feed, TikTok Drafts, Instagram, Facebook, LinkedIn, X (each with its logo).
- A floating card overlaps the right edge: a red "Scheduled" label and a portrait video (a man in a black tee with a caption "BE YOUR EVERY DAY").
- Mobile: the calendar is cropped and not interactive.

## Blocks (1377x606 at 1440, radius 20, text column 506, visual about 553 wide)

1. Publish and schedule to all social media platforms: "Publish to YouTube, Instagram, Facebook, X, TikTok, and LinkedIn in a few clicks." Visual: a dashed circle with six platform icons on it (X, Instagram, LinkedIn, YouTube Shorts, Facebook, TikTok, YouTube; they float), and in the middle a "Schedule Post" card: an "All Platforms" select, a portrait video with a caption ("YOUR OWN VIDEO") and a white Schedule button. Taller than the other blocks (783).
2. Content calendar to keep all your social posts organized: "Easily view past posts and scheduled content with our social media post scheduler, and move or delete posts in one click." Visual: a cropped calendar (Feb 28 to Mar 14) with post cards, the active week bright, the rest faded.
3. AI writes captions & adds trendy hashtags: "Automatically generate engaging titles, descriptions, and add hastags in seconds." Visual: a post composer: avatar with a YouTube badge, Video / Shorts tabs, the title "M4 Max MacBook Pro", a description with coloured hashtags, small tool icons, a Public selector, a date and time row (06 March 2024 12:00 AM GMT+8) and a white Schedule button.
4. Easily track posts impact with analytics: "Analyze social media posts viewership, engagement, and more in one place." Visual: metric cards (Account views 512,472 +20% from last 30 days; Account likes 10,874 +8%; a third card cut off) and a line chart "2 May 2024 - 31 May 2024" with a 200-400 axis.

## Input band

Input pill and the two notes, no heading text of its own in the measured band (244 tall).

## Platform cards

Eight cards, four columns: AI clipping, AI captioning, Social media calendar, AI B-Roll, AI voiceover, Analytics, Audio cleaning, AI reframe; h3 20px / 700, grey line, drawn art.

## API and MCP, FAQ, final CTA

API and MCP: same two art cards as the Captions page. FAQ: How does OpusClip work? / What types of videos can I upload? / Which languages are supported? / How many social media platforms can I post my videos to? (YouTube, YouTube Shorts, Instagram Reels, TikTok, Facebook Page, LinkedIn Business, X) / Can I upload local videos and schedule them? (mp4, up to 200MB) / How do I schedule my social media posts? / Is OpusClip free to use? / I have more questions! CTA: "Post one clip every day for free" over a looping wall of vertical clips, white pill, "No credit card required."

## Motion

Floating platform icons, marquee, scroll fade-ins, FAQ expand, hover on cards. The reference calendar and the Schedule Post card are pictures of UI; ClipForge makes them interactive.

## Mobile (390)

Document 7357px, no horizontal scroll, H1 28px, block h2 20px, platform ring scales to the card width, input stacks (field, then two buttons), sticky bottom bar (credit offer, not copied).

## ClipForge adaptations

- Own licensed stock clips in `public/calendar/` (see SOURCES.md). Platform marks are simplified SVG drawings of the well-known logos, not the official artwork files.
- The calendar, Schedule Post card, composer and analytics are working front-end demos on sample data; nothing is posted, generated by an AI, or measured. Posts live in React state and are lost on reload.
- The calendar opens on the current month with sample posts placed relative to today.
