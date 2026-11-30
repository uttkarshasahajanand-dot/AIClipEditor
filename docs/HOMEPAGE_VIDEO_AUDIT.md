# Homepage video audit

Audited on http://localhost:3000/ . "Before" is what each preview used before the video upgrade; "Now" is what it uses today.

Every footage frame in the mockups goes through one component, `SceneArt`. It used to draw flat vector people; it now plays a real stock clip (muted, looping, lazy, only while visible). That upgraded every mockup at once. The shared video component is `ClipVideo` (`src/components/clipanything/ClipVideo.tsx`).

| # | Section / preview | Before | Now |
|---|---|---|---|
| 1 | Hero headline pill | animated gradient | real looping clip (surf) |
| 2 | Hero input | form | unchanged (no footage) |
| 3 | Demo carousel, Auto-edit slide | did not exist | real clip (broadcasters) + typing prompt box |
| 4 | Demo carousel, AI clipping | illustrated scenes | real clips: source video, detected clips |
| 5 | Demo carousel, AI captioning | illustrated presenter | real clip (talking head) with caption styles on top |
| 6 | Demo carousel, AI reframe | illustrated hills and walking figure | real clip with a gliding crop frame (9:16, 1:1, 16:9) and a live crop drawn from the playing video |
| 7 | Demo carousel, AI B-roll | illustrated scenes | real clips: main frame, three B-roll chips |
| 8 | Demo carousel, AI audio enhance | illustrated scene | real clip (speaker) with transcript, filmstrip and waveform; labelled demo |
| 9 | Demo carousel, AI voice-over | illustrated presenter | real clip (laughing woman) with the text-to-speech panel; labelled demo |
| 10 | Creators strip | text names | unchanged |
| 11 | ClipAnything card | picture from OpusClip | real clip (basketball) with the prompt overlay |
| 12 | ReframeAnything card | video from OpusClip | real clip (hiking) with a gliding crop frame |
| 13 | Workflow (import, edit, schedule) | illustrated scenes | real clips in each stage |
| 14 | AI editor | illustrated preview and timeline | real clip in the preview; timeline and filmstrip show frames of the same footage |
| 15 | Team workspace cards | pictures from OpusClip | drawn interface shapes with still frames of the stock footage (the reference shows pictures here) |
| 16 | Growth, sample feedback | invented quotes from real people, photos from OpusClip | clearly labelled sample feedback with initials |
| 17 | Growth, sample channels | screenshots from OpusClip | still frames of stock footage (the reference shows screenshots) |
| 18 | Video marquees | none on the homepage | n/a |
| 19 | Final CTA | animated gradient | real looping clip (night city), dimmed for readable text |
| 20 | Navbar dropdown cards | drawn scenes | still frames only (the dropdown is closed most of the time) |

Still not moving, on purpose: filmstrip and timeline thumbnails (they are frames, as in a real editor), blurred slide backdrops, team and growth pictures (the reference uses pictures there), navbar cards.

Playback rules: autoplay muted, loop, `playsInline`, `preload="none"`, poster until playback starts, play only while at least 20% visible, carousel slides play only while active, at most 8 clips play at once (the rest wait on their poster until a slot frees), reduced motion keeps the poster.
