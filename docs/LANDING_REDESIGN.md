# Landing page redesign ("Darkroom")

Route `/` only. Components live in `src/components/landing/`; the previous homepage components in `src/components/home/` are untouched except `StudioShowcase.tsx`, which now also exports `StudioWindow` (with a new simulated "AI analysis" tab) so the new page can show the real Studio UI. Login, register and the Studio still use their own tokens and are unchanged.

## Direction
Navy, blue and neutral slate. Tokens are `--lp-*` in `globals.css`: background `#0B1220`, secondary `#111827`, card `#172338`, border `#263449`, text `#F8FAFC` / `#CBD5E1` / `#94A3B8`, primary blue `#2563EB` (hover `#3B82F6`), soft blue `#60A5FA` for highlighted words and small accents, and a light chapter on `#F8FAFC` with `#0F172A` text. Headline highlights use one subtle blue gradient; buttons are solid blue. All feature cards share one navy card style. Display type is Bricolage Grotesque, body is Geist, labels are Geist Mono. The Studio demo section points the Studio components' `--hm-*` tokens at this palette through a wrapper, so the Studio's own theme is unchanged.

## Sections (top to bottom)
Floating pill nav with mega menus; hero with a floating clip wall around a scanned source; trust strip (platform marquee, real sample footage by content type, counters of what the product supports); scroll-driven transformation (the page scrolls the video through scan, cut, caption, format; phones get a self-playing version with a scrubber); the real Studio demo; feature bento with a live mini-demo per feature; sticky how-it-works; three alternating stories (time estimator, moment picker, plan-my-week); front-end publishing walkthrough; final call to action; footer.

## Honesty
No customer logos, testimonials or usage statistics. The time estimator shows and lets you edit both assumptions and says it is an illustration. Publishing and statuses are labelled demo and never contact a platform. Footage is licensed stock (`public/homepage/SOURCES.md`).

## Motion
CSS plus `requestAnimationFrame` and `IntersectionObserver` only. Scroll progress is read once per frame. Loops run only while visible. `prefers-reduced-motion` shows finished states and stops animation.

## Links
Log in `/login`, Sign up and Start `/register` (or `/app` when signed in), Pricing `/pricing`. Anchors used elsewhere in the project still exist: `#features`, `#captions`, `#reframe`, `#how-it-works`, `#workflow`, `#ai-editor`, `#teams`, `#growth`, `#get-started`.

## Navigation
Full-width sticky bar (transparent at the top, blurred navy with a hairline once you scroll or open a menu). Product, Features, Solutions and Resources open one shared panel that glides and resizes under the trigger, so moving between menus never closes and reopens it; Pricing is a plain link. Menus open on hover or click (a click on a hover-opened menu keeps it open), and from the keyboard with Enter, Space or the arrow keys: Down/Up move through items, Left/Right move between triggers, Escape closes and returns focus, Tab out of the panel closes it. Outside clicks and resizing close it. Every link is an existing route or a landing section anchor. Signed-in visitors get an avatar menu (Open Studio, My Clips, Calendar, Log out) using the existing auth module. Phones get a full-screen sheet rendered outside the header (a blurred or transformed ancestor would otherwise become its containing block), with accordions, scroll containment, body scroll lock and pinned Log in / Sign up. Motion respects `prefers-reduced-motion`.
