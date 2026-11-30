# Product pages

Seven dedicated pages, one per item in the Products menu. Each has its own hero visual and layout, a working demo, benefits, FAQ and a closing call to action.

| Page | Route | Signature demo |
|---|---|---|
| AI Clip Generator | `/products/ai-clip-generator` | Long recording to ranked clips, highlight scoring, clip cards |
| Video Repurposing | `/products/video-repurposing` | One source branching into five platform shapes, platform tabs, posts calculator |
| AI Video Editor | `/products/ai-video-editor` | Working editor mock, draggable multi-track timeline, four-shape comparison, caption editor |
| AI Captions | `/products/ai-captions` | Style cycling phone, three-style lab, highlight colours, full customization studio |
| AI Reframe | `/products/ai-reframe` | 16:9 source with moving crop and 9:16 result, draggable crop, platform format table |
| Social Publishing | `/products/social-publishing` | Composer with platform limits, cover picker, scheduler, simulated send |
| Content Calendar | `/products/content-calendar` | Month, week and day calendar with drag-and-drop and keyboard rescheduling |

## Structure

- `src/app/products/<slug>/page.tsx`: server page with metadata and the page content.
- `src/components/products/kit.tsx`: shared sections (Head, FeatureGrid, Steps, UseCases, Faq, CtaBand, Reveal).
- `src/components/products/styles.ts`: display type and card surface strings, usable from server and client code.
- `src/components/products/*Visuals.tsx`: the interactive demo for each page, built on the Studio's own `ClipPlayer`, `Segmented` and `Panel`, its sample clips and its platform rules.
- `src/components/products/Shell.tsx`: the landing navbar and footer inside the graphite theme (`src/components/landing/theme.ts`, shared with the landing page).

Everything is a front-end demo. Analysis, publishing and scheduling are simulated, and the pages say so where a visitor could mistake them for real results.
