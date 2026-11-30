# Enhance Audio: ClipForge measurements and comparison

(Merge target: appended to ENHANCE_AUDIO_REFERENCE.md in spirit; kept as a separate file so the reference notes stay a pure record of the reference.)

## Heights at 1440 (content width 1425)

| Section | Reference | ClipForge |
|---|---|---|
| Hero | 1055 | 1058 |
| Creators | 442 | 442 |
| Fix the sound | 787 | 787 |
| Sharpen (Original/Enhanced) | 874 | 873 |
| Cleanup editor | 950 | 950 |
| What it removes | 610 | 610 |
| Formats carousel | 644 | 644 |
| API and MCP | 765 | 765 |
| Platform cards | 878 | 868 |
| FAQ | 725 | 725 |
| CTA | 702 | 702 |

H1 64px / 600 / 69.12px, 800 wide: identical (letter spacing -3.2px vs -3.36px). At 390: H1 35.9px / 38.8px (reference 36px / 39.6px), hero picture 358x175 (reference 358x187), no horizontal overflow. Mobile document is 11628 against 9435 because the shared platform-cards block alone is about 2990px tall.

## Method and passes

The browser pane in this session captured the reference at 1440 as scaled screenshots; the local page at 1440 could not be screenshotted whole (the pane crops), so 1440 was compared by DOM measurement and the local sections were viewed in screenshots at the pane's own ~800px width and at 390. Two correction passes: (1) section paddings tuned from 1082/762/803/850/570/556/988/672/718 to the numbers above; (2) the demo audio now loops the video at the sound's length (the clip is longer than the sound), the cleanup transcript was shortened so the bad take is not clipped.

## Audio and interactions verified in the browser

Original/Enhanced radios swap the audible file and the drawn waveform (the two real waveforms differ); play starts the video with both audio files in step (the inaudible one muted); mute works; cleanup editor finds 13 flags one by one, a click removes or restores one, Remove all / Restore all work; FAQ rows open and close independently; the carousel arrow slides one card and loops. No console errors; both WAV files and every video and poster returned 200. Playback was verified through the media elements' state (paused, muted, currentTime), not by listening.

## Remaining differences

- The 1440 comparison has no side-by-side screenshot; the pane crops a 1440 viewport.
- The hero panels, cleanup editor and the three "What it removes" pictures are redrawn in React, not copies; their layout is matched to the reference screenshots, not pixel-measured.
- The "Enhanced" audio is the clean source of the same synthetic narration, not model output; the voice is a Windows speech-engine voice.
- Platform cards are 10px shorter than the reference; their heading says "All-in-one" (shared component).
- API and MCP buttons are disabled with a "Coming soon" label (no API or MCP exists); they do not link anywhere.
- Widths 1280, 1024, 768, 375 and 320 were not captured from the reference; locally only 1440, 390 and the ~800px pane were checked.
- FAQ answers are rewritten honestly for a preview with no plans or limits.
