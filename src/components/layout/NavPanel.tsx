"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { LogoMark } from "@/components/ui/Logo";
import { SceneArt } from "@/components/visuals/SceneArt";
import { isCurrentPage, type MenuCard, type MenuLink, type MenuTile, type NavMenu } from "@/data/nav";
import { NavIcon } from "./NavIcon";

type PanelProps = {
  id: string;
  open: boolean;
  menu: NavMenu;
  onNavigate: () => void;
};

/** Links without a destination in this project keep their look but do not navigate. */
function linkProps(link: { href?: string }, onNavigate: () => void) {
  return {
    href: link.href ?? "#",
    onClick: (e: MouseEvent) => {
      if (!link.href) e.preventDefault();
      else onNavigate();
    },
  };
}

function Chip({ children }: { children: string }) {
  return (
    <span className="rounded-[4px] bg-white/10 px-1 pt-[3.52px] pb-[2.56px] text-[8px] leading-none font-medium text-white">
      {children}
    </span>
  );
}

function IconLink({ link, onNavigate }: { link: MenuLink; onNavigate: () => void }) {
  const current = isCurrentPage(link.href, usePathname());
  return (
    <a
      {...linkProps(link, onNavigate)}
      aria-current={current ? "page" : undefined}
      className={`group flex items-start gap-3 rounded-lg p-3 transition-colors duration-200 hover:bg-white/10 ${current ? "bg-white/10" : ""}`}
    >
      <span className={`size-10 flex-none rounded-md p-2 transition-colors duration-200 ease-[ease] group-hover:bg-white group-hover:text-black ${current ? "bg-white text-black" : "bg-white/10 text-white"}`}>
        {link.icon && <NavIcon name={link.icon} />}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex flex-wrap items-center gap-1.5 text-base leading-[1.3] font-medium text-white">
          {link.label}
          {link.chip && <Chip>{link.chip}</Chip>}
        </span>
        {link.description && <span className="text-xs leading-[1.3] text-white/50">{link.description}</span>}
      </span>
    </a>
  );
}

function TextLink({ link, onNavigate }: { link: MenuLink; onNavigate: () => void }) {
  return (
    <a
      {...linkProps(link, onNavigate)}
      className="flex flex-col items-start gap-0.5 rounded-[4px] px-2 py-1.5 transition-colors duration-200 ease-[ease] hover:bg-[#27272a]/50"
    >
      <span className="text-base leading-[1.3] font-semibold text-white">{link.label}</span>
      {link.description && <span className="text-xs leading-[1.3] font-normal text-white/50">{link.description}</span>}
    </a>
  );
}

function TallCard({ card, onNavigate }: { card: MenuCard; onNavigate: () => void }) {
  return (
    <a
      href={card.href}
      onClick={onNavigate}
      className="relative flex min-h-[284px] flex-col overflow-hidden rounded-lg bg-[#171718]"
    >
      <span className="relative z-[1] p-3 text-base leading-[1.3] font-semibold text-white">{card.title}</span>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[134px] overflow-hidden">
        <SceneArt scene={card.scene} still />
      </span>
    </a>
  );
}

function ImageCard({ card, onNavigate }: { card: MenuCard; onNavigate: () => void }) {
  return (
    <a
      href={card.href}
      onClick={onNavigate}
      className="relative block h-[116px] w-[184px] overflow-hidden rounded-lg bg-[#171718]"
    >
      <span aria-hidden="true" className="absolute inset-0">
        <SceneArt scene={card.scene} still />
      </span>
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />
      <span className="relative block p-3 text-base leading-[1.2] font-semibold text-[#fafafa]">{card.title}</span>
    </a>
  );
}

const toneClass: Record<MenuTile["tone"], string> = {
  blue: "bg-[linear-gradient(135deg,#1c2a5a,#3a3f9c_55%,#2b5fa8)]",
  orange: "bg-[linear-gradient(135deg,#3a2a6e,#6a3f8c_55%,#d9803a)]",
};

function Tile({ tile, onNavigate }: { tile: MenuTile; onNavigate: () => void }) {
  return (
    <a
      {...linkProps(tile, onNavigate)}
      className={`flex h-[114px] w-[200px] flex-col items-center justify-center gap-1 rounded-lg ${toneClass[tile.tone]} text-white`}
    >
      <span className="flex items-center gap-1.5 text-[22px] leading-none font-semibold tracking-[-0.03em]">
        <LogoMark className="size-6 flex-none" />
        {tile.title}
      </span>
      <span className="text-[8px] leading-none font-medium tracking-[0.1em] text-white/70">{tile.subtitle}</span>
    </a>
  );
}

/**
 * Mega panel, measured on the reference at 1440px: a 12px-radius panel in 50%
 * grey with a 40px backdrop blur and 12px padding. Features, Solutions and
 * Resources center in the window; Labs centers under its own button. It fades
 * in over 0.5s after a 0.2s delay and disappears at once when closed.
 */
export function NavPanel({ id, open, menu, onNavigate }: PanelProps) {
  const shell = `absolute top-full left-1/2 z-10 -translate-x-1/2 ${
    open
      ? "visible opacity-100 transition-opacity delay-200 duration-500 ease-[ease] motion-reduce:transition-none"
      : "invisible opacity-0"
  }`;

  if (menu.layout === "tools") {
    return (
      <div id={id} inert={!open} className={`${shell} pt-2.5`}>
        <div className="w-[340px] rounded-xl bg-[#444]/50 p-3 backdrop-blur-[40px] max-w-[calc(100vw-16px)]">
          <p className="m-0 px-3 pt-1 pb-3 text-xs leading-[1.3] text-white/50">{menu.title}</p>
          <div className="flex flex-col">
            {menu.links.map((l) => (
              <IconLink key={l.label} link={l} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (menu.layout === "tiles") {
    return (
      <div id={id} inert={!open} className={`${shell} pt-2.5 max-[1099px]:right-0 max-[1099px]:left-auto max-[1099px]:translate-x-0`}>
        <div className="flex gap-2 rounded-xl bg-[#444]/50 p-3 backdrop-blur-[40px]">
          {menu.tiles.map((t) => (
            <Tile key={t.title} tile={t} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    );
  }

  const [mainW, sideW] = menu.columns;
  return (
    <div id={id} inert={!open} className={shell}>
      <div
        className="grid gap-3 rounded-xl bg-[#444]/50 p-3 backdrop-blur-[40px]"
        style={{
          width: `min(${mainW + sideW + 49}px, calc(100vw - 16px))`,
          gridTemplateColumns: `minmax(0, ${mainW}fr) 1px minmax(0, ${sideW}fr)`,
        }}
      >
        <div>
          {menu.layout === "icons" && (
            <>
              <p className="m-0 px-3 pt-1 pb-3 text-xs leading-[1.3] text-white/50">{menu.mainTitle}</p>
              <div className="grid grid-cols-3">
                {menu.links.map((l) => (
                  <IconLink key={l.label} link={l} onNavigate={onNavigate} />
                ))}
              </div>
            </>
          )}
          {menu.layout === "grid" && (
            <div className="grid grid-cols-3">
              {menu.links.map((l) => (
                <TextLink key={l.label} link={l} onNavigate={onNavigate} />
              ))}
            </div>
          )}
          {menu.layout === "pairs" && (
            <div className="grid grid-cols-[160px_109px] content-start">
              {menu.links.map((l) => (
                <a
                  key={l.label}
                  {...linkProps(l, onNavigate)}
                  className="flex h-[39px] items-center rounded-lg px-4 text-[14.08px] leading-[18px] font-medium text-white transition-colors duration-200 ease-[ease] hover:bg-white/10"
                >
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <div aria-hidden="true" className="w-px bg-white/10" />
        <div>
          {menu.layout === "icons" && (
            <>
              <p className="m-0 px-3 pt-1 pb-3 text-xs leading-[1.3] text-white/50">{menu.sideTitle}</p>
              <div className="flex flex-col">
                {menu.sideLinks.map((l) => (
                  <IconLink key={l.label} link={l} onNavigate={onNavigate} />
                ))}
              </div>
            </>
          )}
          {menu.layout === "grid" && (
            <div className="grid h-full grid-cols-2 gap-2">
              {menu.cards.map((c) => (
                <TallCard key={c.title} card={c} onNavigate={onNavigate} />
              ))}
            </div>
          )}
          {menu.layout === "pairs" && (
            <div className="flex gap-2">
              {menu.cards.map((c) => (
                <ImageCard key={c.title} card={c} onNavigate={onNavigate} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
