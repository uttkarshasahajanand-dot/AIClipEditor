# OpusClip business: reference notes

Source: https://www.opus.pro/business (live; DOM geometry, computed styles, section text and one hero screenshot at 1440x900). Mobile and other widths were not captured. The page's Contact Sales buttons go to https://www.opus.pro/contact, which was not inspected. ClipForge routes `/business` and `/business/contact`.

## Sections (1440, document 7528)

| # | Section | Top | Height |
|---|---|---|---|
| 1 | Hero: H1 "Scale video output / and dominate feeds" (64px / 600, two lines), a paragraph, a white "Contact Sales" button (194x56), "Trusted by 20M+ creators and businesses" with a row of company logos and a row of five creator avatars with names and follower counts | 120 | 1087 |
| 2 | "API": H2 "Automate your editing workflow with OpusClip API" (48px), a "Learn more about API" button, then three 1200-wide rows (454, 498, 428 tall) each with text, a stat tile and a 465x300 picture: The #1 reframe engine, Scale and distribute content automatically, Speed to market; then "Why choose OpusClip API?" with three notes | 1207 | 2766 |
| 3 | "OpusSearch": H2 "Automatically scan and find moments from your catalogue", three rows (469, 521, 482 tall) with 465-wide pictures: Search & reuse anything from your catalog, Be first to every trend without creating new videos, Generate more revenue by posting your top moments; each ends with a "Read case study" link | 3974 | 1892 |
| 4 | "OpusClip Business at a glance": four figures | 5865 | 396 |
| 5 | "Create video workflows that boost output and scale" with Contact Sales over a video | 6261 | 580 |
| 6 | Footer | 6841 | |

## ClipForge adaptations (honesty)

No OpusClip logos, customers, statistics or case studies are used. The strip says what it is, figures are labelled goals, case-study links are replaced by sample notes, and every claim about an API, search or security is marked as planned. "Contact Sales" opens a ClipForge contact form at `/business/contact` that validates its fields and shows a local success message: nothing is sent anywhere.

## ClipForge results (1440 unless stated)

H1 64px (64px). Sections 1265/1881/1598/398/620 before the last spacing change (reference 1087/2766/1892/396/580); the API and search paddings were then raised and not re-measured. The contact form validates five fields, shows messages, then a local success state; both Contact Sales buttons go to `/business/contact`. All business videos load. No overflow at 1024, 768, 390 and 320 on the page and the form. Not done: a side-by-side screenshot comparison and the two correction passes.
