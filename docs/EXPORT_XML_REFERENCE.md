# OpusClip Export to XML: reference notes

Source: https://www.opus.pro/export-to-xml (live; inspected at 1440x900 and 390x844 with screenshots of each section). Page width 1425 at 1440 (scrollbar). Same template as the B-Roll, Captions and Calendar pages already in ClipForge. Nothing from OpusClip (video, images, logos) is used.

Route: reference `/export-to-xml`; ClipForge `/features/export-to-xml` (it already exists as a placeholder served by `features/[slug]`; a static route replaces it).

## Section order and heights (1440, document height 6618)

| # | Section | Top | Height | Padding |
|---|---|---|---|---|
| 1 | Hero: H1, line, input, wide editor video | 120 | 833 | 98 / 42 |
| 2 | "Used by 20M+ creators and businesses" | 953 | 442 | 80 / 130 |
| 3 | Block "Export clips to XML in 1 click" | 1395 | 783 | 30 / 30 |
| 4 | Block "Edit your clips freely in your advanced editing tool" (three tabs) | 2178 | 698 | 30 / 30 |
| 5 | Input band | 2876 | 244 | 90 / 90 |
| 6 | "Clip, edit, post, analyze. All in one platform" (8 cards) | 3120 | 1064 | 130 / 80 |
| 7 | FAQ "Got questions?" (9 rows) | 4184 | 1112 | 80 / 160 |
| 8 | Final CTA over a wall of clips | 5296 | 516 | 141.5 / 141.5 |
| 9 | Footer | | | |

There is no API/MCP section and no Vlog / Sport / Podcast selector on this page, so none is built.

## Typography (1440)

H1 60px / 500 / 72px / -4.2px tracking ("Export to XML", 537 wide, white); line 20px grey: "Export your clips as XML files to edit in the NLE software you're most comfortable with." Block h2 40px / 600 / 51.2px / -2px, 506 wide. Tab labels 18px / 400 / 21.6px. Platform h2 42px / 600 / 46.2px, h3 20px / 700. FAQ h2 40px / 500, question 24px / 600 / 36px. CTA h2 40px / 500. Mobile: H1 28px, h2 20px.

## Hero

Input pill with the white "Get free clips" button, "or", an outlined "Auto-edit" button, the sources and languages notes. Under it a 1104x284 looping video (1281x328 source) cropped from a professional video editor: source and program monitors, project panel, a timeline with purple video tracks, green audio and a waveform, playhead moving. Mobile: 358x92, input stacks.

## Block 1: Export clips to XML in 1 click

Text: "After project completion, you can download an XML folder with the XML file, SRT, original video segments, and tutorials." Visual: a portrait clip of a bald man with glasses, a glass "Export XML" button overlapping its lower edge, and a "Folder" panel on the right joined by a dotted arrow, listing 0_0.mp4, 1_0.m4a, caption (folder), caption.srt, result.xml, resultForDaVinci.xml, Adobe Premiere (folder), DaVinci (folder). Block height 783.

## Block 2: Edit your clips freely in your advanced editing tool

Left: h2 and a list of three tabs with 1px separators: "Easily trim & extend video" (active white, others grey), "Manual reframe", "Adjust captions". Right: a 574x353 looping video panel on an orange-to-blue gradient showing the editor, and a caption under it per tab: trim: "We added 30 seconds to the start and end of each clip for easy editing."; reframe: "You can easily reframe the video & adjust the video aspect ratio."; captions: "Import SRT to customize captions with your style and color." Block height 698.

## Input band, platform cards, FAQ, CTA

Input band as on the other pages (244px). Eight platform cards identical to the Captions page (AI clipping, AI captioning, Social media calendar, AI B-Roll, AI voiceover, Analytics, Audio cleaning, AI reframe). FAQ rows: How does OpusClip work? / What types of videos can I upload? / Which languages are supported? / Can I export clips to Adobe Premiere Pro and DaVinci Resolve? ("Exclusively for Pro Plan users") / What's included in the exported XML folder? (XML file, SRT, original video segments, tutorials) / What can I do when I export a clip file to Adobe Premiere Pro? / Is OpusClip free to use? / I have more questions! CTA "Post one clip every day for free" over a wall of clips.

## Motion

Timeline playhead moving in the hero video, tab switching with the video panel changing, marquee, scroll fade-ins, FAQ expand, card hover.

## Mobile (390)

Document 5328px, H1 28px, h2 20px, input stacks, editor video 358x92, tab panel video 328x201, no horizontal scroll, sticky credit bar (not copied).

## ClipForge adaptations

- Own licensed stock clips in `public/export-to-xml/` (SOURCES.md). The editor mockups are React/CSS drawings of a generic editing application, not a copy of any product's interface.
- The export demo really builds and downloads two small text files in the browser: a sample XML (a simple Final Cut Pro style xmeml sequence listing the chosen clips) and an SRT. They are samples: they are not tested in Premiere Pro or DaVinci Resolve and the clips they point at do not exist on the viewer's disk.
- The trim, reframe and caption demos edit on-page state only.

## Hero picture, re-measured (second pass)

The hero picture is a 9 second looping video (`export-to-xml-video-transcode.mp4`, 1281x328) shown in a 1104x284 mask with radius 20. Watching it frame by frame: a dark navy panel with a purple "Export to Premiere Pro" button (0 to about 1.2s); the button turns into a floating white XML file icon (about 1.2 to 4s); a video editor slides up showing its effect controls and a program monitor with two stacked portrait clips (about 4 to 5s); the view pans down to the project panel and timeline where a cursor drags a clip edge and a tooltip shows start, end and duration (about 5.5 to 8.5s); loop. On phones the whole video simply scales (358x92).

ClipForge: `src/components/xml/XmlHeroVisual.tsx` recreates that sequence on a 1104x284 canvas with CSS keyframes (`xv-*` in globals.css, 9s loop, paused offscreen, final timeline frame for reduced motion), scaled to the available width, with real clips in the monitor and project panel. The editor is a generic drawing; the "Pr" badge is a plain monogram, not Adobe's icon.

Local vs reference (1440): h1 218 / 218, line 298 / 298 (537 wide, 20px on 24px), input 394 / 394, picture 556 / 556, header height 833 / 833. At 390 the picture is 342x88 against 358x92 (the reference's gutter is 16px; ClipForge's hero now uses 16px too after this pass).
