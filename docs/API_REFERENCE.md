# OpusClip API page: reference notes

Source: https://www.opus.pro/api (live; DOM geometry, computed styles, text and screenshots of every section at 1440x900; every code tab clicked and its text read). Mobile (390) and other widths were not captured. Nothing from OpusClip is reused (no logos, customer names, statistics or images); ClipForge route `/api`.

## Section order and heights (1440, content width 1425, document 7488)

| # | Section | Top | Height |
|---|---|---|---|
| 1 | Hero: pill "How Audacy Drove 1B+ Views", H1, paragraph, "Get API key" (white) and "Talk to sales" (dark) | 120 | 527 |
| 2 | "Built for AI agents": code card 950 wide at x238 over a looping backdrop video, "Works with" wordmarks | 647 | 762 |
| 3 | "What you can build with OpusClip API": five 1200x507 cards (second 550), 49 gap | 1409 | 3082 |
| 4 | "Who is OpusClip API for?": four cards, "Talk to sales" | 4491 | 666 |
| 5 | "Why choose OpusClip API?": one large and two stacked cards | 5157 | 679 |
| 6 | "Built for agents and the developers": four cards | 5836 | 517 |
| 7 | CTA "Build scalable, efficient video workflows faster with OpusClip API." + two buttons | 6352 | 448 |
| 8 | Footer | 6800 | 687 |

## Typography

H1 64px / 600 / 69.2px / -3.36px, 800 wide, two lines ("The video API every / AI agent can call"). Paragraph 18px grey, about 640 wide. Section h2 48px / 600 / 51.84px / -2.4px (widths 369 / 600 / 517 / 564 / 725 / 800). Feature cards: 32px title, grey 16px text, a stat tile (28px bold figure over a 14px label, then 15px text with bold lead).

## Code card

Tabs cURL, TypeScript, Python (Python is the default tab on load); each 38px high pill, the active one filled. Copy button top right (copies the visible code, label changes to "Copied"). Dark inner box 950x263 with a scrollbar, monospace 12px, syntax colours (comment grey, keyword pink, string orange, property blue). Under it "View documentation ↗". Below the card "Works with" and five wordmarks (Anthropic, OpenAI, Cursor, Cline, Vercel). Code texts: a POST to /api/clip-projects as cURL, as fetch in TypeScript with conclusionActions, curationPref and brandTemplateId, and as requests in Python.

## Feature cards (right visual 465x407 each)

1 Auto caption & reframe: a wide clip, a sync badge and a collage of reframed vertical clips; stat "No.1 clipping tool". 2 Automate your editing workflow: a dashed circle with six icon nodes (clip, copy, crop, upload, in, captions) around a looping vertical video 140x249; stat "$100k+ saved". 3 Turn your footage into feeds: five portrait clips above a news-style wide card with an up arrow; stat "1000+ videos daily". 4 Scale distribution across channels and languages: three tilted vertical clips with captions in other languages; stat "20+ languages". 5 Clip live moments in real time: a phone with social icons around it and a scene timeline; stat "1.4M+ viewers".

## Who, why, agents

Who: Developers (a code snippet), Media companies (CMS/MAM then "Generate clips"), Professional creators ("Add captions in my brand style"), Agencies ("Schedule posts in 10 mins" with social icons). Why: "The #1 video editing API for scaling videos" (orbit with logo), "Trusted world wide" (customer logos), "SOC 2 Type II". Agents: "OpusClip MCP for AI Agents" (a POST chip with Copy and "Copied!"), "6+ official SDKs" (list), "Public OpenAPI + llms.txt", "Self-serve free tier".

## ClipForge adaptations (honesty)

- ClipForge has no API. The page keeps the reference layout but every claim is rewritten: no customer names, no statistics, no SOC 2, no SDK count, no "trusted by". Stat tiles show planned capabilities, labelled "Planned". The code samples are illustrative with a placeholder host (`api.clipforge.example`) and a placeholder key; buttons that would open sign-up show a notice instead.
- The footage is licensed stock (public/api/SOURCES.md); the interface is React.

## ClipForge measurements (1440) and results

Section heights: hero 526 (527), code 762 (762), features 3082 (3082), who 666 (666), why 679 (679), agents 517 (517), CTA 448 (448); document 7424 (7488, reference footer is 687 and ours is the shared footer). H1 64px / 69.2px, 800 wide: identical. No horizontal overflow at 1280, 1024, 768, 430, 390, 375, 320. Code tabs: Python default, switching changes the visible code (checked for all three), Copy copies exactly the visible code (831 characters for TypeScript, matched) and shows "Copied" for 1.8s. Syntax colours come from a small tokenizer in src/data/api-code.ts; there are no line numbers because the reference shows none.
Method: the reference was compared by DOM measurement at 1440 and by screenshots of each section; the local page was viewed in screenshots at the pane's ~800px width and measured at 1440. Two correction passes: (1) a 100px horizontal overflow from the backdrop fixed and the content container widened to the reference's 1200 of content; (2) section paddings tuned to the heights above.
Differences: the reference's code backdrop video is replaced by a dimmed, blurred looping licensed clip; wordmarks under "Works with" are plain text, not logos; customer names, statistics, SOC 2 and the SDK count are replaced by labelled "Planned" copy.
