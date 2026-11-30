"use client";

import { useId, useMemo, useState } from "react";
import { CATEGORIES, WORKFLOWS, filterWorkflows, type Category } from "@/data/mcp-workflows";
import { WorkflowCard } from "./WorkflowCard";

/**
 * The gallery: category radios and a search box (they combine), then the
 * cards. When nothing is filtered the first two cards are the large featured
 * ones, as on the reference; otherwise every card is the same size.
 */
export function Gallery() {
  const id = useId();
  const [cat, setCat] = useState<Category | "All">("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => filterWorkflows(WORKFLOWS, cat, q), [cat, q]);
  const featured = cat === "All" && !q.trim();
  const opts: (Category | "All")[] = ["All", ...CATEGORIES];
  return (
    <section aria-label="Workflows" className="mx-auto w-full max-w-[1248px] px-6 pb-10 min-[768px]:pb-[60px]">
      <div className="mb-8 flex flex-col gap-4 min-[768px]:flex-row min-[768px]:items-center min-[768px]:justify-between">
        <div role="radiogroup" aria-label="Category" className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] leading-5">
          {opts.map((o) => (
            <button key={o} type="button" role="radio" aria-checked={cat === o} onClick={() => setCat(o)} className={`cursor-pointer border-b pb-1 font-medium transition-colors ${cat === o ? "border-white text-white" : "border-transparent text-white/55 hover:text-white"}`}>
              {o}
            </button>
          ))}
        </div>
        <label htmlFor={`${id}-s`} className="relative block w-full min-[768px]:w-[384px]">
          <span className="sr-only">Search workflows</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="absolute top-1/2 left-3 -translate-y-1/2 text-white/50"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.500-3.500" /></svg>
          <input id={`${id}-s`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="h-[38px] w-full rounded-lg border border-white/10 bg-[#141416] pr-3 pl-9 text-[13px] text-white outline-none placeholder:text-white/40 focus:border-white/30" />
        </label>
      </div>
      <p role="status" className="sr-only">{list.length} workflows shown</p>
      {list.length ? (
        <ul className={`m-0 grid list-none gap-x-6 gap-y-10 p-0 ${featured ? "grid-cols-1 min-[768px]:grid-cols-6" : "grid-cols-1 min-[640px]:grid-cols-2 min-[992px]:grid-cols-3"}`}>
          {list.map((w, i) => (
            <li key={w.slug} className={featured ? (i < 2 ? "min-[768px]:col-span-3" : "min-[768px]:col-span-2") : ""}>
              <WorkflowCard w={w} big={featured && i < 2} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid min-h-[260px] place-items-center rounded-[20px] border border-white/10 text-center">
          <div className="flex flex-col items-center gap-3">
            <p className="m-0 text-lg font-semibold text-white">No workflows match “{q.trim()}”{cat !== "All" ? ` in ${cat}` : ""}</p>
            <button type="button" onClick={() => { setQ(""); setCat("All"); }} className="h-10 cursor-pointer rounded-lg bg-white px-4 text-sm font-medium text-black hover:bg-white/85">Clear search and filters</button>
          </div>
        </div>
      )}
    </section>
  );
}
