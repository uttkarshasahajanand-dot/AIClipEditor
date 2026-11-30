"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { ChevronDownIcon, CloseIcon } from "@/components/ui/icons";
import { Logo, LogoMark } from "@/components/ui/Logo";
import { isCurrentPage, menuHasCurrent, navItems, type MenuLink, type MenuTile, type NavMenu } from "@/data/nav";
import { NavIcon } from "./NavIcon";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

const rowClass =
  "flex w-full items-center justify-between px-2 py-3 text-left text-[14px] leading-[17px] font-medium transition-colors duration-200 ease-[ease]";

function go(link: { href?: string }, onClose: () => void) {
  return (e: MouseEvent) => {
    if (!link.href) e.preventDefault();
    else onClose();
  };
}

function Row({ link, onClose, icon, describe }: { link: MenuLink; onClose: () => void; icon?: boolean; describe?: boolean }) {
  const current = isCurrentPage(link.href, usePathname());
  return (
    <a
      href={link.href ?? "#"}
      onClick={go(link, onClose)}
      aria-current={current ? "page" : undefined}
      className={`flex items-center gap-3 rounded px-2 py-2 transition-colors duration-200 hover:bg-white/10 ${current ? "bg-white/10" : ""}`}
    >
      {icon && link.icon && (
        <span className="size-5 flex-none text-white">
          <NavIcon name={link.icon} />
        </span>
      )}
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex items-center gap-1.5 text-sm leading-[17px] font-semibold text-white">
          {link.label}
          {link.chip && (
            <span className="rounded-[4px] bg-white/10 px-1 pt-[3.52px] pb-[2.56px] text-[8px] leading-none font-medium">
              {link.chip}
            </span>
          )}
        </span>
        {describe && link.description && (
          <span className="text-xs leading-[1.3] font-normal text-white/50">{link.description}</span>
        )}
      </span>
    </a>
  );
}

function MobileTile({ tile, onClose }: { tile: MenuTile; onClose: () => void }) {
  const tone =
    tile.tone === "blue"
      ? "bg-[linear-gradient(135deg,#1c2a5a,#3a3f9c_55%,#2b5fa8)]"
      : "bg-[linear-gradient(135deg,#3a2a6e,#6a3f8c_55%,#d9803a)]";
  return (
    <a
      href={tile.href ?? "#"}
      onClick={go(tile, onClose)}
      className={`flex h-[114px] flex-1 flex-col items-center justify-center gap-1 rounded-lg ${tone} text-white`}
    >
      <span className="flex items-center gap-1 text-[18px] leading-none font-semibold tracking-[-0.03em]">
        <LogoMark className="size-5 flex-none" />
        {tile.title}
      </span>
      <span className="text-[7px] leading-none font-medium tracking-[0.1em] text-white/70">{tile.subtitle}</span>
    </a>
  );
}

/** What each menu shows inside its accordion, following the reference's mobile menu. */
function MenuBody({ menu, onClose }: { menu: NavMenu; onClose: () => void }) {
  if (menu.layout === "tiles") {
    return (
      <div className="flex gap-2 px-0 pt-1 pb-3">
        {menu.tiles.map((t) => (
          <MobileTile key={t.title} tile={t} onClose={onClose} />
        ))}
      </div>
    );
  }
  if (menu.layout === "tools") {
    return (
      <div className="pb-2">
        {menu.links.map((l) => (
          <Row key={l.label} link={l} onClose={onClose} icon describe />
        ))}
      </div>
    );
  }
  if (menu.layout === "icons") {
    return (
      <div className="pb-2">
        {menu.links.map((l) => (
          <Row key={l.label} link={l} onClose={onClose} icon />
        ))}
        <p className="m-0 px-2 pt-3 pb-1 text-sm leading-[17px] text-white/50">{menu.sideTitle}</p>
        {menu.sideLinks.map((l) => (
          <Row key={l.label} link={l} onClose={onClose} icon />
        ))}
      </div>
    );
  }
  return (
    <div className="pb-2">
      {menu.links.map((l) => (
        <Row key={l.label} link={l} onClose={onClose} describe={menu.layout === "grid"} />
      ))}
    </div>
  );
}

/**
 * Full-screen panel under the banner, as on the reference: 80% dark grey with a
 * 40px blur, a 56px top row (logo, close) and the six menu items separated by
 * 1px lines. The four menus open as accordions with the same content as on
 * desktop (Features with icons, Solutions with descriptions, Resources as a
 * plain list, Labs as two tiles). Page scroll is locked while open (see Navbar).
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const path = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
      className={`fixed inset-x-0 top-12 bottom-0 z-50 overflow-y-auto bg-[#2f2f2f]/80 backdrop-blur-[40px] transition-opacity duration-300 min-[992px]:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="mx-auto max-w-xl px-3 pb-4">
        <div className="flex h-14 items-center justify-between pl-1.5">
          <Logo compact />
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="flex size-[38px] cursor-pointer items-center justify-center text-white"
          >
            <CloseIcon />
          </button>
        </div>

        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {navItems.map((item) => {
            const isOpen = expanded === item.label;
            return (
              <li key={item.label} className="border-t border-white/10">
                {item.menu ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : item.label)}
                      className={`${rowClass} ${isOpen || menuHasCurrent(item.menu, path) ? "text-white" : "text-white/50 hover:text-white"}`}
                    >
                      {item.label}
                      <ChevronDownIcon
                        width={14}
                        height={14}
                        className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div inert={!isOpen} className="overflow-hidden">
                        <MenuBody menu={item.menu} onClose={onClose} />
                      </div>
                    </div>
                  </>
                ) : (
                  <a href={item.href} onClick={onClose} className={`${rowClass} text-white/50 hover:text-white`}>
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
          <li className="border-t border-white/10">
            <Link
              href="/features/ai-producer/sign-in"
              onClick={onClose}
              className={`${rowClass} text-white/50 hover:text-white`}
            >
              Sign in
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
