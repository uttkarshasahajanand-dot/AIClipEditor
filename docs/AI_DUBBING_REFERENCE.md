# OpusClip AI Dubbing: reference notes

Source: https://www.opus.pro/ai-dubbing (inspected live at 1440x900, plus 390x844 for the mobile layout). The page scrolls 1425px wide at 1440 because of the scrollbar. Nothing here is copied media: OpusClip's videos, images and logos are not used by ClipForge. Items marked "not re-measured" were seen in screenshots only.

## Section order and heights (1440px, document height 9057)

| # | Section | Top | Height | Notes |
|---|---|---|---|---|
| 0 | Banner + sticky navbar (shared) | 0 | 48 + 72 | existing ClipForge nav |
| 1 | Hero (`dub_hero`) | 120 | 1033 | pad 100 / 80 |
| 2 | "Used by 20M+ creators and businesses" strip | 1153 | 442 | avatar + name marquee, pad 80 / 130 |
| 3 | Statement | 1595 | 454 | one 48px heading, 58px line-height |
| 4 | Four feature blocks | 2049 | 2380 | 1200x480 cards, radius 20, gap 100 |
| 5 | "25 languages, and counting" | 4429 | 421 | pill chips in 5 rows |
| 6 | "Dub your first video in three steps" | 4849 | 614 | three cards |
| 7 | Statistics row | 5463 | 296 | four figures with dividers |
| 8 | "Clip, edit, post, analyze. All in one platform" | 5839 | 895 | black, 4x2 cards |
| 9 | FAQ "Got questions?" | 6814 | 881 | 7 rows, first open |
| 10 | Final CTA | 7695 | 674 | video panel |
| 11 | Footer (shared) | | | |

## Typography (1440)

- H1 64px / 600 / 69px line / -3.4px tracking, 800px wide, centred. Mobile 36px.
- Section h2 48px / 600 / 52px / -2.4px. Mobile 28px.
- Feature h3 36px / 600 / 40px / -1.1px, 450px wide column.
- Step and platform card h3 18px / 600. FAQ question 24px / 600 / 29px, 704px rows.
- CTA h2 64px. Eyebrows 16px / 600: hero eyebrow white at 50%, feature eyebrows lime green and upper case.
- Body 20px white/50 in the hero (632 wide); 16-18px grey in features.

## Hero

- Eyebrow "AI VIDEO DUBBING", H1 "The easiest way to dub your video in your own voice", line "Translate any video into 25 languages using a clone of your voice. No re-recording, no dubbing studio, no generic AI voiceover."
- Input pill 632x64 (link field with a plus icon, white "Dub a video free" button), "or", outlined "Upload files". Mobile: field on its own row, two buttons below.
- Video panel 800x458, white 4% fill, radius 20, with a 781x439 stage: five per-language 1920x1080 videos (35s each, muted by default, not looping, no controls). The active language's video shows; the others are hidden.
- Overlay on the stage: top-right round sound toggle; bottom-left round pause/play button; bottom row of language pills: English, German, Japanese, Spanish, Turkish, "+20 languages" (plain text). Active pill is white with dark text; others are dark translucent. Burned-in captions on the footage change with the language.
- Mobile: panel full width with a ~270px stage, pills scroll horizontally.
- Video has audio (dubbed). ClipForge stock clips have none, so ClipForge has no sound toggle.

## Creators strip

"Used by 20M+ creators and businesses" over a row of round avatars with names, auto-scrolling marquee. ClipForge uses its labelled sample-creator marquee (no real people claimed).

## Statement

"The only dubbing tool that clones your voice, hears every speaker, and works on the clips you just made". Centred, 48px.

## Feature blocks

Each 1200x480, `#191919`-like dark card, radius 20; text column 450 wide at left (eyebrow, h3, 16px grey paragraph, optional link), visual column about 500 wide at right. Visual overlaps the card edge (top ~40px above on some). Gap between cards 100.

1. VOICE CLONING, "Your voice, in 25 languages". Visual: portrait clip with a glass dropdown "Select a language (25)" listing Norwegian, French (highlighted, cursor), German, Greek, Italian, Japanese; list cycles. Link "See all 25 languages".
2. MULTI-SPEAKER DETECTION, "Built for videos with more than one person in them". Visual: two stacked clips (woman top, man bottom) each with a glass "Speaker 1"/"Speaker 2" waveform pill that animates.
3. TRANSCRIPT EDITING, "Fix a translation without redoing the dub". Visual: portrait clip with a glass transcript panel (French text), a word highlighted, and a toolbar Edit / Add / delete / chevron under a cursor.
4. BULK DUBBING, "Dub every clip from one video at once". Visual: stack of three clips, a white "Bulk dub" pill with cursor.

Mobile: card stacks, text first then a ~326x316 visual, 24px padding.

## Languages

Heading "25 languages, and counting", line "Dub once. Publish everywhere." Pills in order: English, German, Spanish, French, Portuguese, Italian, Dutch, Russian, Polish, Indonesian, Ukrainian, Swedish, Turkish, Norwegian, Croatian, Romanian, Slovak, Greek, Danish, Finnish, Hungarian, Czech, Japanese, Korean, Vietnamese.

## Three steps

Cards ~384x? dark, radius 20, media on top, then "01. Add your video" / "02. Pick a language" / "03. Preview and export" with a 14-16px grey line.
1. Person with phone over a dashed "Drop a video" box. 2. Language bubbles (Korean, German "Hallo, wie geht's?", Spanish). 3. Portrait clip with a download button and Korean caption.

## Statistics

25 languages | minutes (not a multi-day studio wait) | $0 (voice actors or studio fees) | 100% (your own voice, cloned). Big 48-56px numerals, 14px grey captions, 1px dividers.

## Platform

"Clip, edit, post, analyze. All in one platform", line "No more app-hopping or needing to pay for separate tools. Get everything you need all in one platform." Eight cards (4x2): AI clipping, AI captioning, AI B-Roll, AI Dubbing, AI voiceover, Audio cleaning, AI reframe, Social media calendar. Each: dark card with drawn art, 18px title, 14px grey line. Hover lifts slightly.

## FAQ

Seven rows, 704px wide, first open: Does voice cloning happen automatically? / What if my video has several speakers? / Can I edit the translation after dubbing? / How many languages can I dub into? / What does dubbing cost? / What if my audio is too noisy to clone? / Can I dub a YouTube video? Chevron rotates on open.

## Final CTA

Rounded dark panel with a loop video (`final_cta_video.mp4`, 1324x567, muted, loop, autoplay). Content over it: "Your voice. Every language. One click.", line "Dub your next video in your own voice and publish it everywhere.", white "Dub a video free" button, "No credit card required".

## Mobile (390)

H1 36px, h2 28px, docH 9912, no horizontal scroll; sticky bottom bar "Get 90 Credits for Free / No credit card required / Trusted by 20M+ video creators" (ClipForge does not copy the credit offer).

## Videos on the reference

5 hero videos (1920x1080, 35s, muted, no loop, with audio) + 1 CTA loop. Feature and step visuals are looping clips/images.

## Animations seen

Hero stage swaps video on pill click; pause/play toggles; language dropdown scrolls; waveform bars pulse; marquee scroll; FAQ expand; fade-in on scroll; stats are static numerals.

## ClipForge adaptations

- Own stock footage (Mixkit, licensed) in `public/ai-dubbing/`; no OpusClip media.
- No real dubbing, no dubbed audio: every demo is labelled as a demonstration.
- No invented testimonials or stats beyond the four reference figures, which are product claims copied as page copy structure and shown as ClipForge's own demo claims.
