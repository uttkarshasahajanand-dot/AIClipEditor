# OpusClip blog: reference notes

Source: https://www.opus.pro/blog and https://www.opus.pro/blog/opusclip-4-0 (live; DOM geometry, computed styles, text and a screenshot at 1440x900). Routes in ClipForge: `/resources/blog` and `/resources/blog/[slug]`.

## Landing page (1440, document 2510): a light page

- White background, text #18181b, font Geist. Navbar as on the marketing site.
- Hero (463 tall): featured article, title at the left (48px / 600 / 51.84px, 480 wide), author avatar with name and role, and a 640x360 rounded cover on the right.
- "Recent posts" (24px / 700) with a rounded search pill "Search for a post" (300x40) at the right. A grid of 3 columns of 364px cards, gap 32: a 364x205 cover, a title (22px / 600 / 26.5px) and an author row (36px avatar, 16px / 500). Rows are 371 and 343 tall. Below: "Load more" (143x56) and a "Previous" link when paginated.
- Nine posts on the first page, one tagged "Case Study".

## Article page (document 6001)

H1 centred 64px / 600, 800 wide; date; a wide cover (1377x495); body column 684 wide at x135 (18px / 28px text, h2 44px, h3 32px, images 600x338, a closing signature); a right rail at x919: "On this page" with the headings and a card "Use our Free Forever Plan" with a button. Footer.

## ClipForge adaptations

The reference posts are OpusClip's own writing by its staff; ClipForge publishes original posts about the ClipForge preview (titles in the same genres: a launch note, a case-study style post, how-tos). Authors are invented sample names with initials. Covers are drawn compositions or licensed stills. Search, tag filter and Load more work; every card opens its own article page with a table of contents and share buttons that copy the link.

## ClipForge measurements (1440) and results

Landing: H1 48px, container 1156 of content (corrected from 1243 after the first measurement made cards 393 wide; 364 expected), 13 posts (6 shown, Load more adds 6), tag chips plus search combine (Case Study: 3, "captions": 5 after load). Article: H1 64px, body 684, rail with a table of contents that follows the scroll, related posts; unknown slugs return 404; 13 article pages are generated statically. The shared navbar and footer stay dark on this light page (the reference's are light). No overflow at 390 and 320.
