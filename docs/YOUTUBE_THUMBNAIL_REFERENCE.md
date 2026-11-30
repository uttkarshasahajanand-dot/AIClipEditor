# OpusClip YouTube Thumbnail Maker: reference notes

Source: https://clip.opus.pro/tools/youtube-thumbnail-maker (live; inspected at 1440x900 and 390x844, scrolled top to bottom, interactions tried with an invalid link only). This is a different template from opus.pro's marketing pages: a slim tool header instead of the main navbar, and the page scrolls inside a full-height container (`h-screen overflow-y-auto`, 4777px of content at 1440, 9450px at 390). Nothing from OpusClip (thumbnails, images, videos) is used by ClipForge.

Route: reference `/tools/youtube-thumbnail-maker`; ClipForge the same, `/tools/youtube-thumbnail-maker`. ClipForge's navbar has no Tools menu, and the reference page does not use the main navbar either, so the page has its own tool header like the reference.

## Section order (1440, offsets from the bottom of the 84px header)

| # | Section | Top | Notes |
|---|---|---|---|
| 0 | Tool header, 84px (padding 24, 16 on phones) | 0 | logo button "OpusClip | YouTube Thumbnail Maker" with a "Free" badge; right: white "Sign up for OpusClip" button 167x36, radius 10 (phones: "Sign up") |
| 1 | Hero | 80 | H1 |
| 2 | Tool card | 280 | 672x196, radius 24, #2C2C2E |
| 3 | "Discover amazing thumbnails by creators like you." + two carousel rows | 608 | 18 thumbnails, 269x151, radius 8 |
| 4 | "Get More Clicks with Eye-Catching Thumbnails" + 4 feature rows | 1098 | rows 280px apart |
| 5 | "Create, design, publish, grow. All-in-one YouTube creator platform" + 8 cards | 2444 | 4 columns |
| 6 | FAQ "Got questions?" (5 rows) | 3459 | 846 wide |
| 7 | "Find more tools" chips | 4182 | 800 wide |
| 8 | Footer line | 4728 | "©2025 OpusClip Inc. All Rights Reserved." |
| 9 | Floating panel, bottom right | fixed | "Let AI work its magic by adding clips, captions, B-roll, and more" |

## Typography (Geist Sans)

H1 48px / 600 / 48px line / -2.4px tracking, 920 wide, white (4 lines at 390: 192px). Lead 20px / 28px, #a1a1aa, 920 wide. "Discover amazing" 16px / 600 / 24px. Section h2 30px / 600 / 36px. Feature h3 20px / 600 / 26px, text 552 wide. Platform h3 18px / 600 / 28px. FAQ question 18px / 600 / 28px. "Find more tools" 24px / 600 / 28.8px / -0.6px. Tool chips 16px.

## Tool card

672 wide (min 512, full width less 24px on phones), padding 8 24 16, gap 16. Options row (centered, gap 16): "Include face" (upload icon, white 14px/500, 137x36, radius 6; it is an image file input accepting png, jpg, jpeg, webp) and "See example" (help icon, zinc 14px/500, 144x36; active state is a white-on-dark pill). Input: 624x48, bg #18181b, 1px #27272a border, radius 6, padding 0 16, link icon, 14px text, placeholder that cycles through "Drop link to your TikTok / Zoom / Twitter / Instagram / Rumble / Vimeo / Dropbox video" about every 1.5s. Button "Generate Thumbnail": 624x48, #fafafa, radius 10, 14px / 600, text #09090b.

Behaviour on click with an invalid link ("hello"): the input dims (opacity 50, pointer-events off) with a spinner in place of the link icon for a moment, then the input gets an orange border and the line "Please enter a valid URL" in orange appears under it, pushing the button down 20px. (With a valid link the real site starts processing and opens a new tab.)

## Carousel

Two rows of 269x151 thumbnails (pitch 285), the first drifting left at about 91px/s and the second right at the same speed, continuous. 18 distinct images (9 per row). Thumbnails are bold YouTube-style designs of creators, games and explainers.

## Feature rows

Each row 960 wide, 231 tall image (320x231) and 552 text, alternating: image right, left, right, left; 64px padding above and below. Headings: "No design skills needed. Just upload and go" / "Perfect for creators, marketers, and YouTube beginners" / "Produce thumbnails like the top YouTubers, effortlessly" / "Turn viewers into subscribers with professional thumbnails". Pictures: a link field with a "Get free thumbnail" button and a cursor; a collage of thumbnails; a link field under a thumbnail; a bar chart rising with an arrow.

## Platform cards

AI clipping, AI captioning, Social media calendar, AI B-roll, AI voiceover, Analytics, Audio cleaning, AI reframe; 214x208 picture, 18px title, 14px grey line; four columns inside a 1280 container (padding 64), about 32px gaps. Texts specific to YouTube ("Turn long videos into viral YouTube Shorts in 1 click" and so on).

## FAQ

Bordered rounded container 846 wide, rows 92px with a chevron; questions: How can custom AI thumbnails improve my YouTube video views? / What file formats does the thumbnail software support? (JPG, PNG, GIF) / How does the AI suggest thumbnail designs? / What styles and themes can users create with your software? / How does your software save time for creators with many videos?

## Find more tools

24 chips (radius 10, 1px border white 10%, first two with a brighter border and 5% fill), each with an emoji: YouTube Transcript Maker, AI Video Summarizer, YouTube Name Generator, YouTube Description Generator, YouTube Hashtag Generator, YouTube Title Generator, TikTok Username Generator, Video Converter, Video Noise Remover, AI Photo Relighting, Video Compressor, AI Show Note Generator, Video Script Generator, TikTok Caption Generator, TikTok Bio Generator, TikTok Hashtag Generator, MOV to MP4, MP4 to MOV, AVI to MP4, MKV to MP4, WebM to MP4, MP4 to WebM Converter (22 shown).

## Floating panel

Collapsed: a dark rounded bar with a sparkle icon, "Let AI work its magic by adding clips, captions, B-roll, and more" and a chevron; bottom right, about 340 wide (full width less 24px on phones). Expanded (about 355x460): a picture area, a title and line that cross-fade, four progress dots, a white "Try OpusClip for Free" button and "*A new tab will open while processing", chevron down to collapse. Slides: "Try AI-powered clips while you wait" / "Get auto captions while you wait" / "Add engaging B-roll while you wait" / "Get perfect framing while you wait".

## Mobile (390)

Header: logo and a truncated title, "Sign up" button. H1 still 48px (4 lines), lead 20px (5 lines), card 366 wide, thumbnails 247x139, panel as a full-width bar. Document 9450px.

## ClipForge adaptations

- The page scrolls normally (not inside a container). Header is ClipForge's own logo.
- Thumbnails are drawn in the browser from licensed stock frames (see SOURCES.md), not copied artwork.
- "Generate Thumbnail" runs a simulation: it validates the link, shows progress and makes four sample thumbnails from stock frames; downloads are real JPG and PNG files made from those drawings. Nothing is fetched from the link and no AI model is involved. "Include face" really takes an image file (checked for type and size) and places it on the sample thumbnails.
- The find-more-tools chips are not links: those tools do not exist in ClipForge.

## Reference vs local (1440x900), measured

| Item | Reference | ClipForge |
|---|---|---|
| H1 top / size | 164 / 920x96 | 164 / 920x96 |
| Lead top | 268 | 268 |
| Tool card | 364, 672x196 | 364, 672x196 |
| Generate button | 624x48 | 624x48 |
| Carousel row speeds | 91px/s left and right | 92px/s left and right |
| Carousel thumbnail (390) | 247x139 | 257x145 |
| Document height | 4861 (4777 + 84 header) | about 4790 |

Interaction check on the reference: an invalid link ("hello") briefly dims the input with a spinner, then shows an orange border and "Please enter a valid URL"; ClipForge does the same (650ms check, orange border and message, cleared when typing). The reference opens a new tab for valid links; ClipForge runs the simulation in place.

Known differences: the reference scrolls inside a full-height container and ClipForge scrolls the page; thumbnails are ClipForge's own drawings from stock frames; the floating panel uses video slides; the tools chips are inert; the carousel is not draggable (the reference's looks like a carousel library and may be); feature pictures are redrawn.
