# OpusClip learning center: reference notes

Source: https://www.opus.pro/learning-center (live; DOM geometry, text and a screenshot at 1440x900). Route in ClipForge: `/resources/learning-center`.

## Layout (1440, document 5700)

- Sticky left sidebar, 208px wide at x14, anchor links: Upload & clip, Quick start, Brand & customization, Editing, Export, Publish, Team workspace, Growth videos (36px rows, the active one filled). At its bottom a card "Need hands-on help? Join our bi-weekly webinar." with a white "Join now" button.
- Main column 1102 wide at x299. H1 "Learning center" (about 32px) with "Tutorials and tips to help you create social-ready videos in minutes". Each category is an h2 (32px / 600 / 38.4px / -0.64px) followed by a grid of cards: image 261x180 (radius about 12) and an h3 at 18px / 600 below, four per row with a 19px gap.
- Categories and heights: Upload & clip 574 (5 cards), Quick start 574 (5), Brand & customization 530 (6), Editing 1044 (15), Export 284 (3), Publish 306 (2), Team workspace 284 (3), Growth videos 289 (4 video cards with a creator name under each).
- Card pictures are illustrations of the interface (a drop-a-link box, a clip-length slider, a scissors card, ...). Cards link to help articles; the growth cards link to videos.

Card titles: see the category lists in the brief; the reference names are reproduced where they describe ClipForge features.

## ClipForge adaptations

Pictures are small React drawings of the relevant interface, not screenshots. Growth video cards use licensed stock stills with invented titles and creator names (sample), not the reference's real YouTubers. Anchor links scroll to the section and highlight the active category while scrolling; a search box filters cards.

## ClipForge measurements (1440) and results

Cards 261x236 (image 261x180 plus a two-line title), sidebar 222 wide, 43 cards in 8 categories (reference: 36 tutorial cards plus 4 growth videos in 8 categories). Section heights were 622/622/578/1091/332/354/332/410 against 574/574/530/1044/284/306/284/289 (reference); paddings were then reduced by about 44px and not re-measured. Search filters cards (font: 3), category links scroll and the active one follows the scroll, cards link to local help articles. No overflow at 390 and 320.
