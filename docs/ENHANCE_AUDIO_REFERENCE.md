# OpusClip Enhance Audio: reference notes

Source: https://www.opus.pro/enhance-audio (live; DOM geometry and computed styles of every section at 1440x900 and 390x844, screenshots of every section at 1440). Widths 1280, 1024, 768, 375 and 320 were not captured from the reference. Nothing from OpusClip is reused. The reference's own file names say "enhance-speech"; the page is titled "Enhance Video Audio".

Route: reference `/enhance-audio`; ClipForge `/features/enhance-audio`. The Features menu entry "Enhance speech" (a placeholder page) now opens this page and the "Audio cleaning" platform cards link to it.

## Section order and heights (1440, content width 1425, document 9398)

| # | Section | Top | Height |
|---|---|---|---|
| 1 | Hero: H1, paragraph, input, 800x500 player with two glass panels | 120 | 1055 |
| 2 | "Used by 20M+ creators and businesses" | 1175 | 442 |
| 3 | "Fix the sound, tighten the delivery": two 590x400 cards | 1617 | 787 |
| 4 | "The easiest way to sharpen your audio" (Original/Enhanced video 772x396) | 2404 | 874 |
| 5 | "Clean audio, tight delivery and professionally mixed" (editor video 772x418) | 3278 | 950 |
| 6 | "What it removes": three 387x260 cards | 4228 | 610 |
| 7 | "Crisp and clean audio for every format": carousel of 416x300 cards | 4837 | 644 |
| 8 | "Also available via API and MCP": two 568x340 cards | 5481 | 765 |
| 9 | "Clip, edit, post, analyze. All in one platform": 8 cards | 6326 | 878 |
| 10 | FAQ "Got questions?": five 800-wide rows | 7283 | 725 |
| 11 | Final CTA over a video, 1324x598 | 8008 | 702 |
| 12 | Footer | 8710 | 687 |

No input band, no number cards.

## Typography (1440)

H1 64px / 600 / 69.12px / -3.36px, 800 wide, two lines ("Pro-level audio with no / additional equipment"). Hero paragraph 20px / 30px, 632 wide. Section h2 48px / 600 / 51.84px / -2.4px (widths 705 / 794 / 800 / 339 / 790 / 640 / 482 / 1200). Eyebrows (lime, 14px, uppercase, icon): SPEECH ENHANCEMENT, SPEECH CLEANUP. FAQ question 24px / 600. CTA h2 64px, paragraph 20px, button 197x56, note 14px. Input pill 476x64 with a 150x52 "Enhance audio" button and an outlined 132x64 "Upload files". Mobile (390): H1 36px / 39.6px, h2 24px / 28.8px, hero picture 358x187, document 9435.

## Visuals

- Hero: an 800x500 video-player card (rounded, play button and progress bar at the bottom) of a woman at a podcast mic on a warm background. Two glass panels overlap it: "Speech enhancement" (326x141, left, a waveform with a green sweep and sparkles) and "Speech cleanup" (352x200, right, a transcript with "ummm" highlighted red, "you know" struck through, a 0.15s pause chip and a cursor).
- Fix the sound: left a man by a jet with a waveform bar and a green sweep; right a woman at a mic with a transcript and a checklist (6 pauses, 15 filler words, 4 bad takes, "Remove all"). Titles "Speech Enhancement" and "Speech Cleanup" with a paragraph beneath each.
- Sharpen: a frame about 800 wide with a glow behind it; a pill toggle "Original | Enhanced" top-left, a mute button top-right, a centre play button and a waveform across the bottom. Two videos (original, enhanced) with different audio, no loop.
- Cleanup: an editor window in a device frame: title bar "AI Video Editing: Slash Hours Off Your Workflow!", "Speech cleanup" button, transcript with filler words green or dim and orange pause chips (0.48s, 0.6s), a two-person preview, a tool rail, a timeline with thumbnails. A looping video.
- What it removes: dark cards with a picture and 20px title: Remove background noise (waveform and mic icon), Remove filler words and pauses (a "6 pauses / 15 filler words / Remove all" card), Remove bad takes (transcript with a red struck sentence).
- Formats: cards 416x300, 20px gap (436 pitch), a label pill bottom-left (Podcasts, Interviews, Creator videos, Tutorials, Team meetings, Courses), repeated three times; two 36px round arrow buttons centred below, 18px apart, slide by one card.
- API and MCP: two cards. API: dashed arcs with four video-icon nodes around a logo. MCP: a 3x2 grid of tool tiles (four with logos). Each has a title, a paragraph and two buttons ("Get an API key" filled, "API docs ↗" outlined; "Connect MCP", "MCP docs ↗").
- Platform cards: 274 wide, 326 tall, 20px gap. FAQ: no dividers, chevron on the right, all collapsed.
- CTA: rounded panel over a dimmed, blurred video, centred.

## Copy

Hero paragraph "Enhance your audio by removing background noise, filler words, pauses, and bad takes in one click." Fix the sound: "Speech Enhancement and Speech Cleanup run on the same upload, finishing different parts of one job." Enhancement text: "Recordings often happen anywhere — kitchen, car, runway. The voice returns to the front, and the setting stops competing with your words." Cleanup text: "Restarts, dead air, and half-thoughts fill first takes; cutting them out manually is the slowest edit part. That pass is done for you." Sharpen paragraph: "Speech enhancement isolates the speaker vocals and removes any background sound, including music and overlapping voices, allowing you to have crisp audio every single time." Cleanup paragraph: "Speech cleanup finds every flub, pause, sigh, and bad take automatically. Each one gets flagged inline, so you can just approve cuts instead of scrubbing a two hour recording manually." Removes: "A waterfall, traffic, the fan behind you. Stripped out without thinning the voice on top." / "“You know”, “like”, stutter repeats, and the dead air between sentences." / "Retakes, restarts, and self-corrections — flagged wherever a sentence gets started over." CTA "No more manual audio fixes or extra equipment" / "Enhance audio now" / "No credit card required". FAQ: five questions (settings manual or automatic, what it improves, languages, long recordings, free plan).

## ClipForge adaptations

- Real licensed clips (SOURCES.md) with interface drawn in React: the player panels, checklists, transcript, timeline and cards.
- Audio: two original WAVs made for the demo (synthesised narration, with and without synthetic noise); the "Enhanced" sound is the clean source, labelled as a demonstration, not model output. The waveform is drawn from the real decoded audio.
- The creators strip shows labelled sample profiles; the FAQ answers are rewritten honestly for a preview with no plan limits.
