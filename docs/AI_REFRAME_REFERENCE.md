# OpusClip AI Reframe: reference notes

Source: https://www.opus.pro/ai-reframe (live; inspected at 1440x900 and 390x844, scrolled top to bottom; motion watched in the browser, not read from stills). Page width 1425 at 1440 (scrollbar). Same family of template as the Captions and Calendar pages. Nothing from OpusClip (video, images, logos, creator names) is used.

Route: reference `/ai-reframe`; ClipForge `/features/ai-reframe`. The Features menu item "AI Reframe" now points there (it pointed at a homepage section).

## Section order and heights (1440, document 9486)

| # | Section | Top | Height | Padding |
|---|---|---|---|---|
| 1 | Hero: badge, H1, input, before / after pair | 120 | 1222 | 98 / 42 |
| 2 | "Used by 20M+ creators and businesses" | 1342 | 442 | 80 / 130 |
| 3 | "The only AI reframe tool built for everyone, all video types and social platforms" + moving row of clips | 1784 | 720 | 80 / 80 |
| 4 | Input band | 2504 | 244 | 90 / 90 |
| 5 | Block "Reframe any video content in 5 mins" | 2748 | 570 | 30 / 30 |
| 6 | Block "Always focus on what matters most" | 3318 | 618 | 30 / 30 |
| 7 | Block "Dynamic layouts that fit any platform" | 3936 | 666 | 30 / 30 |
| 8 | Block "Customize your video with powerful manual reframe" | 4602 | 592 | 30 / 30 |
| 9 | "Clip, edit, post, analyze. All in one platform" (8 cards) | 5194 | 1064 | 130 / 80 |
| 10 | "Also available via API and MCP" | 6258 | 765 | 80 / 80 |
| 11 | FAQ "Got questions?" (9 rows) | 7022 | 1142 | 80 / 160 |
| 12 | Final CTA over a wall of clips | 8164 | 516 | 141.5 / 141.5 |

## Typography (1440)

H1 60px / 500 / 72px / -4.2px tracking, 864 wide (first words grey, "resize any video" white). Section h2 (vids) 42px / 600 / 46.2px, 920 wide. Block h2 40px / 600 / 51.2px / -2px, 506 wide. Platform h2 42px, h3 20px / 700. API h2 48px. FAQ h2 40px / 500, question 24px / 600 / 36px. CTA h2 40px / 500. Mobile: H1 28px, vids h2 24px, block h2 20px.

## Hero

Pill "OpusClip ranks #1 in reframe accuracy" (a marketing claim, not reproduced), H1 "The easiest way to resize any video in one click", input pill with white "Resize video now" button, "or", "Upload files". Under it a before / after pair: a 530x302 "Before" card (dark rounded device frame, a landscape gaming video with a yellow crop frame sliding across it) at x186; an "AI Reframe" pill button with dashed arrows between; a 310x544 "After" card at x930 (a vertical composition: a face-cam strip on top, the cropped game below). The two are vertically centred on each other (After 614 to 1158, Before 735 to 1037). Small "Before" and "After" pills under the cards. On phones the whole pair scales (177x101 and 103x181 at 390).

## Genre row

Ten items in a row that drifts to the right at 61px/s (item pitch 240, so one group of ten is 2554px): 200x357 vertical clips, except the fifth (Webinar), a 354x354 square. Each has a pill label above ("Interview", "Podcasts", "Gaming", "Speech", "Webinar", "TV show", "Sports", "Ads", "Education", "Vlog"; 14px) and a small creator badge over the clip's bottom-left. Clips loop and play (muted). The reference names real creators; ClipForge labels each "Sample clip".

## Blocks

1. Reframe any video content in 5 mins: a landscape clip (game footage) with a round dark arrow button on its right edge and a tall vertical card overlapping it (a face-cam on top, the crop below). Text: "Skip manual editing. Our ReframeAnything model, the most advanced AI reframe model, automatically detects your video genre, and applies reframing tailored to your content for a professional finish."
2. Always focus on what matters most: a 16:9 clip (an ostrich in a desert) with a green tracking box that follows the subject, a "16:9" pill under it, a tall 9:16 card to its right showing the tracked crop with a "9:16" pill, and three carousel dots between them. Text: "The ReframeAnything model smartly tracks moving speakers and objects, and keeps the most important elements centered to keep your audience engaged."
3. Dynamic layouts that fit any platform: grey wireframe boxes (no video): a tall box, a large box, a dashed split stack and so on, rearranging as layouts switch. Text: "AI smartly applies and switches layouts that fit your video and platform, making your video look more professional and dynamic."
4. Customize your video with powerful manual reframe: a vertical card with a face on top and a man in a cap below, a white crop rectangle with corner and edge handles on the lower panel and a "Crop" chip. Text: "Take full control of your video. Easily customize frames, switch layouts, and create videos just the way you want."

## Platform, API and MCP, FAQ, CTA

Platform cards as on the Captions page (AI clipping, AI captioning, Social media calendar, AI B-Roll, AI voiceover, Analytics, Audio cleaning, AI reframe). API and MCP as on the Captions page. FAQ rows: How does OpusClip work? / What types of videos can I upload? / Which languages are supported? / What types of videos can AI Reframe handle? / Can I adjust the aspect ratio of my content? (9:16, 1:1, 16:9 in Editor > Clip Layout Settings) / Can I customize my frame? / Does AI Reframe handle moving objects or dynamic scenes? / Is OpusClip free to use? / I have more questions! CTA "Post one clip every day for free".

## Motion

Yellow crop frame sliding in the Before card while the After card follows; the genre row; the green tracking box and the carousel dots; wireframe layouts rearranging; scroll fade-ins; FAQ expand; card hover.

## Mobile (390)

Document 8013px, no horizontal scroll. H1 28px, input stacks (field, then two buttons), hero pair scaled, genre row 24px heading with chips, blocks stack.

## ClipForge adaptations

- Own licensed stock clips in `public/ai-reframe/` (SOURCES.md).
- Every crop, tracking box and layout is scripted over real footage. There is no detection or tracking: the paths are keyframes written for each clip, and the page says so.
- The manual reframe demo is real in the browser (drag and resize a crop box, pick an aspect ratio), on a scripted clip.
- The badge claiming a #1 accuracy ranking is not reproduced.
