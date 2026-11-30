# Style preview clips

All 25 current clips and their licences are listed in SOURCES.md.

Put one portrait (9:16) MP4 and one poster JPG per style here, named after the
style id, then set `video` on that style in
`src/components/ai-producer/styles-data.ts`:

    video: {
      src: "/producer/styles/office-desk-explainer.mp4",
      poster: "/producer/styles/office-desk-explainer.jpg",
    },

Style ids: office-desk-explainer, restaurant-documentary, grainy-collage-kinetic,
van-vlog-doodles, cut-paper-conversation, cobalt-word-cards,
quiet-office-interview, neon-outdoor-vlog, red-faceless-explainer.

Only use footage you have the rights to. Keep clips short (5 to 12 seconds),
muted-friendly and under a few MB so hover playback starts quickly.
