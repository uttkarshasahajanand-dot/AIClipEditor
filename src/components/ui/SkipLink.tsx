"use client";

/** A keyboard shortcut past the navigation. It is invisible until it takes focus, then moves focus to the page's main area. */
export function SkipLink() {
  return (
    <a
      href="#main"
      onClick={(e) => {
        const main = document.querySelector("main");
        if (!main) return;
        e.preventDefault();
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
        main.scrollIntoView({ block: "start" });
      }}
      className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-[#ECE8E0] px-5 py-3 text-[14px] font-semibold text-[#141414] shadow-lg outline-none transition-transform duration-200 focus:translate-y-0 focus-visible:ring-2 focus-visible:ring-[#D6C3A0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] motion-reduce:transition-none"
    >
      Skip to main content
    </a>
  );
}
