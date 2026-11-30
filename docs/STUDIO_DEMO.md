# ClipForge Studio: frontend demo

Routes (all client-side, no backend, no API routes, no credentials):

| Route | What it does |
|---|---|
| `/app` | Create: drag/drop or browse for a video, validation, load animation, native preview, file details (name, size, duration, resolution), replace/remove, clip options, "Analyze video" (simulated, 8 stages), or "Use the sample video" |
| `/app/clips` | Results: masonry of clips in their own aspect ratios, hover/tap preview (one video plays at a time), score ring, category filter, sort, inline rename, multi-select, select all/none, bulk delete, publish selected |
| `/app/clips/[id]` | Editor: live player limited to the trim range, draggable trim handles + fields, aspect ratio (9:16, 1:1, 4:5, 16:9), fill/fit layout, subject position, caption style/font/size/colours/position, editable caption lines, title, category, revert, real WebM export of the trimmed range |
| `/app/publish` | Composer: clips, platforms (demo connections), caption, hashtags, per-platform overrides and title, cover frame picker, publish now or schedule, phone-style preview |
| `/app/calendar` | Month/week/day calendar of simulated posts, drag a scheduled post to another day, details drawer (reschedule, cancel, retry) |
| `/app/history` | Filterable list of simulated posts with status, caption, preview and actions |
| `/app/accounts` | Demo connect/disconnect per platform |

## What is real and what is simulated

Real: file selection and validation, browser object URLs, duration/resolution reading, video preview, bounded playback of the chosen range, thumbnails captured from your video, trimming state, the WebM export of the trimmed range (recorded in real time with `captureStream` and `MediaRecorder`; captions are not burned in), local persistence.

Simulated, and labelled in the interface: the analysis (an 8-stage animation), clip selection (demo clips spread over your video's length, seeded by file name and size), AI scores and categories, caption text (placeholder lines, not a transcript), social accounts, publishing, scheduling outcomes (a scheduled post becomes "Publishing (Demo)" when its time arrives while the tab is open, then "Published (Demo)"; about one in seven becomes "Failed (Demo)" so retry can be seen).

## State

`src/lib/studio/store.ts` holds everything in one store (`useSyncExternalStore`), saved to `localStorage` under `clipforge:studio:v2`. The uploaded file cannot be saved: its object URL is revoked on replace/remove/reset and is gone after a refresh. Clips from an upload keep a small JPEG thumbnail and ask for the video again to play. Only one clip video plays at a time in the results grid; the editor mounts one player.

## Sample footage

The sample project uses the licensed Mixkit clips in `public/homepage/videos` (see `public/homepage/SOURCES.md`).

## Files

`src/app/app/**` (routes), `src/components/studio/**` (views and shell), `src/lib/studio/**` (store, mock data, media helpers, platform rules), `src/lib/captions.ts` (caption types and aspect ratios).

## Studio theme (neutral graphite)

The Studio uses a neutral graphite palette: #141414 base, #1F1F1F cards, #FAFAFA ink, an off-white primary button (#ECE8E0) and a single restrained champagne accent (#D6C3A0). No blue. Studio components read the `--hm-*` and `--lp-*` tokens; `StudioShell` (`src/components/studio/Shell.tsx`) overrides them on its root element, so only `/app/*` is restyled and `/login` and `/register` keep their own look. Red is used only for errors and failed states.

The Create page (`CreateView.tsx`) is the upload-first workspace: drop zone with hover, drag and selected states, preview and metadata, a five-stage simulated analysis (about 9 s), recent project and quick actions. All animations respect `prefers-reduced-motion`.
