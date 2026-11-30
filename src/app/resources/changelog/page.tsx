import type { Metadata } from "next";
import { Glow } from "@/components/landing/shared";
import { CtaBand } from "@/components/products/kit";
import { ProductShell } from "@/components/products/Shell";
import { Newsletter } from "@/components/resources/blog/BlogIndex";
import { ReleaseNotes } from "@/components/resources/changelog/ReleaseNotes";

export const metadata: Metadata = {
  title: "Changelog: what's new in ClipForge | ClipForge AI",
  description: "Sample release notes showing how ClipForge updates will read: new features, improvements and fixes. They are demonstration content, not a record of shipped releases.",
};

export default function ChangelogPage() {
  return (
    <ProductShell>
      <ReleaseNotes />
      <Newsletter eyebrow="Stay updated" title={<>Hear about new releases <span className="text-lp-sky">when they land.</span></>} text="A short note when something new arrives in ClipForge. This signup is a demo: nothing is sent or stored, and no newsletter is connected yet." />
      <CtaBand title={<>Try the newest features <Glow>in the Studio.</Glow></>} text="Open the Studio, run the sample video and see clips, captions, framing and scheduling working together." label="Open the Studio" second={{ label: "Explore the products", href: "/products" }} posters={["scene-vlogger", "podcast", "ed-interview"]} />
    </ProductShell>
  );
}
