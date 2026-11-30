# OpusClip homepage: reference notes

Source: https://www.opus.pro/ (inspected live at 1440x900; the page scrolls at 1425px wide because of the scrollbar). These notes record what was measured. Items marked "not re-measured" were measured during the earlier homepage build and not checked again in this pass. Nothing here is copied media: OpusClip's videos and images are not used by ClipForge.

## Page structure and section heights (1440px)

Document height 8285px. The page is a header block, then eight sections, then a footer, in this order:

| # | Section | Top | Height | Padding (top / bottom) |
|---|---|---|---|---|
| 1 | Header (hero: eyebrow, headline, line, input, demo carousel) | 120 | 1312 | 80 / 24 |
| 2 | "Used by" creators strip | 1432 | 324 | 24 / 80 |
| 3 | AI editing models (ClipAnything, ReframeAnything) | 1757 | 976 | 80 / 80 |
| 4 | Workflow automation | 2732 | 918 | 80 / 80 |
| 5 | AI editor | 3650 | 1078 | 80 / 80 |
| 6 | OpusClip for teams (3 cards) | 4728 | 795 | 80 / 80 |
| 7 | A partner to your growth (two tabs, marquee) | 5522 | 702 | 80 / 80 |
| 8 | Got questions? (6 items) | 6224 | 813 | 80 / 80 |
| 9 | Get started (final call to action with video) | 7037 | 618 | 80 / 160 |
| - | Floating input bar (sticky, appears after the hero input scrolls away) | n/a | 64 | 0 |

ClipForge's homepage (same order, 1440px): hero + demo 550 + 788, creators 410, models 943, workflow 917, AI editor 1077, teams 794, growth 702, FAQ 814, get started 618; document height about 8363px.

## Navbar

- Banner 48px over a 72px bar (60px below 992px), sticky, 80% black with 40px backdrop blur. Items, in order: Features, Solutions, Resources, Pricing, For business, Opus Labs; Sign in and a white "Sign Up" button on the right.
- Dropdowns open on hover and click, fade in over 0.5s after a 0.2s delay (not re-measured; see `src/components/layout/NavPanel.tsx`), 12px radius, 50% grey with 40px blur, 12px padding.

### Features (live, current)

Panel title "Features", 13 links in three columns, with a side column "Agentic workflows" (3 links). Tags: New, Updated.

| Link | Tag |
|---|---|
| AI Producer | New |
| Animated captions | |
| AI Reframe | Updated |
| ClipAnything | |
| Social scheduler | |
| Brand template | |
| AI B-Roll | |
| Export to XML | |
| Team workspace | |
| Editor | Updated |
| Thumbnail generator | New |
| Enhance speech | New |
| AI video dubbing | New |
| Side: API | |
| Side: MCP | New |
| Side: Inspiration gallery | |

### Solutions (live, current)

Ten links in three columns (Creators, Media & entertainment, Marketers, Podcasters, Agencies, Livestreamers, Advertisers, Church, E-commerce, Real estate) beside two picture cards (Media & Entertainment with brand logos, Creators with a growth chart).

### Resources

Five links (Customer stories, Blog, Learning center, Help center, Product change log) and two picture cards. Pricing and For business are plain links. Opus Labs opens two banner tiles.

## Hero

- Eyebrow, then the headline "Turn any footage into [looping video pill] 10x faster": 60px / 600, 1200px wide, -2.4px tracking. The pill is a 386x94 muted looping video.
- A 20px grey line, the input pill (link field, white "Get free clips" button), "or", and an outlined "Auto-edit" button.
- Demo carousel: tabs Auto-edit, AI clipping, AI captioning, AI reframe, AI B-Roll, AI audio enhance, AI voice-over. Slides are 1000x600 (5:3) with videos on the video slides; neighbouring slides sit dimmed at the sides.

## Sections

- Headings are 48px / 600 / 51.84px, -1.584px tracking, 800px wide, with a 16px eyebrow and a 20px/30px grey line.
- Models: two 584x396 #191919 cards, 20px radius, 32px apart. ClipAnything shows a prompt over footage; ReframeAnything is a 584x396 looping video.
- Teams: three #191919 cards, 384x408, 24px gap, 28px padding, 20px radius, each with a 3:2 picture.
- Growth: tab row, then two scrolling rows of quote cards that loop seamlessly.
- FAQ: 1200px column, 20px-radius rows with a 1px border, opening with a 0.2s height transition.
- Final CTA: 36px headline, input bar, looping video background; sticky from 992px.

## Videos on the reference (5)

| Where | Size | Behaviour |
|---|---|---|
| Hero headline pill | 386x94 | muted, loop, autoplay |
| Hero carousel slides (2 of them) | 1000x600 | muted, loop, autoplay |
| AI editing models, ReframeAnything | 584x396 | muted, loop, autoplay |
| Final CTA background | full width | muted, loop, autoplay, lazy |

## Not re-measured in this pass

Hover states, exact marquee speeds, the mobile menu and the responsive layouts at 1280, 1024, 768, 390, 375 and 320px were measured when the homepage was first built and are documented in the comments of the matching components. Run the comparison again before relying on them.
