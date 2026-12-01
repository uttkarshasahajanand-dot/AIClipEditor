"use client";

import Link from "next/link";
import { useState } from "react";
import { DOCS, findDoc } from "@/data/help-docs";
import { FAQ } from "@/data/home";
import { useT } from "@/lib/i18n";
import { useStudio } from "@/lib/studio/store";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Icon } from "./ui";
import { Section, ring } from "./settings/shared";

const POPULAR = ["getting-started", "things-you-should-set-up-first", "use-clipanything", "upload-your-video", "captions-only", "reframe-only"];
const linkBtn = `inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-1.5 text-[13.5px] font-semibold ring-1 ring-lp-ink/25 transition-colors hover:bg-hm-ink/[0.07] ${ring}`;

/** For browsers that block the clipboard API: select the text in a hidden field and use the older copy command. */
function legacyCopy(text: string): boolean {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

/**
 * Help and support inside the Studio. Everything links to pages that already exist (the public Help Center, the
 * learning center and the contact page) or does something real on this device (copying a diagnostics note). ClipForge
 * is a preview with no support inbox, live chat or ticket system, and this page says so rather than pretending.
 */
export function HelpView() {
  const { t } = useT();
  const s = useStudio();
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");

  const docs = POPULAR.map((slug) => findDoc(slug)).filter((d): d is NonNullable<typeof d> => Boolean(d));

  // Nothing personal: no name, email or account id. Just what someone helping would need to reproduce a problem.
  const diagnostics = () =>
    [
      "ClipForge Studio (demo) diagnostics",
      `Time: ${new Date().toISOString()}`,
      `Browser: ${navigator.userAgent}`,
      `Window: ${window.innerWidth} x ${window.innerHeight}`,
      `Language: ${navigator.language}`,
      `Reduced motion: ${reduced ? "yes" : "no"}`,
      `Demo workspace: ${s.projects.length} projects, ${s.clips.length} clips, ${s.posts.length} posts`,
      `Documents available in Help Center: ${DOCS.length}`,
    ].join("\n");

  const [note, setNote] = useState("");
  async function copy() {
    const text = diagnostics();
    setNote(text);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = legacyCopy(text);
    }
    setCopied(ok ? "done" : "failed");
    window.setTimeout(() => setCopied("idle"), 4000);
  }

  return (
    <div className="lp-rise">
      <header className="mb-8">
        <p className="m-0 font-mono text-[11.5px] tracking-[0.14em] text-lp-sky uppercase">{t("help.eyebrow")}</p>
        <h1 className="m-0 mt-2 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.02] font-semibold tracking-[-0.04em]">{t("help.title")}</h1>
        <p className="m-0 mt-2 max-w-[38rem] text-[14.5px] text-lp-text2/70">{t("help.subtitle")}</p>
      </header>

      <div className="flex max-w-[860px] flex-col gap-5">
        <Section id="help-center" icon="folder" title={t("help.center.title")} hint={t("help.center.hint")}>
          <ul className="m-0 grid list-none gap-2 p-0 min-[640px]:grid-cols-2">
            {docs.map((d) => (
              <li key={d.slug}>
                <Link href={`/resources/help/docs/${d.slug}`} className={`flex h-full flex-col gap-1 rounded-xl border border-lp-line bg-hm-ink/[0.03] p-3.5 transition-colors hover:bg-hm-ink/[0.07] ${ring}`}>
                  <span className="text-[14px] font-medium">{d.title}</span>
                  <span className="font-mono text-[10.5px] tracking-wide text-lp-muted uppercase">{d.group}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-2 border-t border-lp-line pt-5">
            <Link href="/resources/help" className={linkBtn}>{t("help.center.open")}</Link>
            <Link href="/resources/learning-center" className={linkBtn}>{t("help.center.learning")}</Link>
            <Link href="/resources/changelog" className={linkBtn}>{t("help.center.whatsNew")}</Link>
          </div>
        </Section>

        <Section id="faq" icon="info" title={t("help.faq.title")} hint={t("help.faq.hint")}>
          <div className="flex flex-col gap-2">
            {FAQ.map((f) => (
              <details key={f.q} name="studio-faq" className="group rounded-xl border border-lp-line bg-hm-ink/[0.03] open:bg-hm-ink/[0.05]">
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-[14px] font-medium marker:content-none [&::-webkit-details-marker]:hidden ${ring}`}>
                  {f.q}
                  <Icon name="chevR" className="size-4 flex-none text-lp-muted transition-transform duration-200 group-open:rotate-90 motion-reduce:transition-none" />
                </summary>
                <p className="m-0 px-4 pb-4 text-[13.5px] leading-relaxed text-lp-text2">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section id="contact" icon="mail" title={t("help.contact.title")} hint={t("help.contact.hint")}>
          <p className="m-0 text-[13.5px] leading-relaxed text-lp-text2">{t("help.contact.body")}</p>
          <Link href="/contact" className={`mt-4 ${linkBtn}`}>{t("help.contact.open")}</Link>
        </Section>

        <Section id="report" icon="alert" title={t("help.report.title")} hint={t("help.report.hint")}>
          <p className="m-0 text-[13.5px] leading-relaxed text-lp-text2">{t("help.report.body")}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={copy} className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-lp-blue px-4 py-1.5 text-[13.5px] font-semibold text-hm-bg transition-colors hover:bg-lp-blue2 ${ring}`}>
              <Icon name={copied === "done" ? "check" : "download"} className="size-4" />
              {copied === "done" ? t("common.copied") : t("help.report.copy")}
            </button>
            <Link href="/contact" className={linkBtn}>{t("help.report.goContact")}</Link>
            <span role="status" className={`text-[12.5px] ${copied === "failed" ? "text-red-500" : "text-lp-muted"}`}>{copied === "done" ? t("help.report.copiedClipboard") : copied === "failed" ? t("help.report.blocked") : ""}</span>
          </div>
          {note && <textarea readOnly aria-label={t("help.report.noteAria")} value={note} rows={8} className="mt-4 w-full resize-none rounded-xl border border-lp-line bg-hm-bg p-3 font-mono text-[12px] leading-relaxed text-lp-text2 outline-none focus:ring-2 focus:ring-lp-blue2" />}
        </Section>
      </div>
    </div>
  );
}
