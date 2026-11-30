# OpusClip changelog (Canny): reference notes

Source: https://opusclip.canny.io/changelog (live; DOM geometry, computed styles and text at 1440x900; one screenshot). Route in ClipForge: `/resources/changelog`. This is a Canny page with its own light visual system, not the dark marketing site.

## Layout (1440, document 7852)

- Page background white, text near-black, font Inter. Header: logo (36px) and name at x235, "Log in" outlined and "Sign up" filled indigo buttons at the right edge; below it tabs Roadmap, Feedback, Changelog (active, indigo with an underline) on a 1px bottom border.
- Title row at x235: H1 "Changelog" 32px / 700, subtitle "Follow up on the latest improvements and updates." with a vertical rule and an RSS link; below, a search field "Search Entries..." and a "Filters" button on the right (width of the content column, about 960).
- Feed: each entry has the date in a left column (x235) and the content column at x415, about 680 wide: a "New" green badge and a grey product badge, title 20px / 600, a paragraph, bullet lines that start with an emoji, images 680x364, a row with "N likes", share icons (copy link, Facebook, X) and a three-dot menu top right. Entries are separated by a 1px rule. Eleven entries load first.
- Entry types seen: new style options, audio import, animated lower thirds with numbered steps, publishing to more social platforms, B-roll animations, an assistant integration, clearer voice, brand vocabulary, a YouTube short link, a cleaner dashboard.

## ClipForge adaptations

The entries are ClipForge's own build notes for this preview (the pages and demos added over time, dated), not OpusClip's product history. Images are drawn interface mockups. Likes and share are local only: a like toggles in the browser and nothing is stored on a server. Search and the Filters menu (category) work.

## ClipForge measurements (1440) and results

H1 32px / 700, date column and 680px content column as on the reference (title at x409 against 415). 11 entries, 5 shown first and more load as you scroll (or press Load more). Verified: like toggles and persists in localStorage, search (font: 1 entry, nonsense: empty state), Filters (Improved: 3), infinite load. Share buttons open Facebook or X with this page's address; Copy link copies it. No overflow at 390 and 320. Not verified: pixel comparison.
