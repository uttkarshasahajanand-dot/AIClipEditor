import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";

/** Slim promo strip above the navbar, with a soft glow along its bottom edge. */
export function AnnouncementBar() {
  return (
    <div className="relative isolate h-12 overflow-hidden bg-black">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 140% at 50% 130%, rgb(120 150 190 / 0.55), transparent 70%), radial-gradient(30% 120% at 20% 150%, rgb(103 35 255 / 0.35), transparent 70%), radial-gradient(30% 120% at 80% 150%, rgb(60 200 220 / 0.22), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <Link
        href="#"
        className="group mx-auto flex h-full max-w-full items-center justify-center gap-1.5 px-4 text-[13px] font-medium text-white sm:text-sm"
      >
        <span className="truncate">
          ClipForge 1.0 preview is here. Turn one video into a week of content.
        </span>
        <span className="hidden shrink-0 items-center gap-1 text-white/80 transition-colors group-hover:text-white sm:inline-flex">
          See what&apos;s new
          <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
}
