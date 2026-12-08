"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useBag } from "./Bag";
import { Logo } from "./Logo";
import { categories, products, byCategory } from "@/lib/products";
import { site } from "@/lib/site";

export function Header() {
  const { count, setOpen } = useBag();
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = [
    { href: "/shop", label: "Shop All", n: products.length },
    ...categories.map((c) => ({ href: `/shop?c=${c.id}`, label: c.label, n: byCategory(c.id).length })),
    { href: "/about", label: "Our Story" },
  ];

  return (
    <>
      <header className="gutter fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between text-bone mix-blend-difference">
        <Link href="/" aria-label="O3 Steez home" className="text-[17px]">
          <Logo />
        </Link>
        <nav className="flex items-center gap-5 text-[13px] uppercase tracking-[0.12em]">
          <button onClick={() => setOpen(true)} className="cursor-pointer hover:opacity-70">
            Bag ({count})
          </button>
          <button onClick={() => setMenu(true)} className="cursor-pointer hover:opacity-70" aria-expanded={menu}>
            Menu
          </button>
        </nav>
      </header>

      <div
        className={`weave fixed inset-0 z-[60] flex flex-col transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${
          menu ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!menu}
      >
        <div className="gutter flex h-16 items-center justify-between">
          <Link href="/" className="text-[17px]" tabIndex={menu ? 0 : -1}>
            <Logo />
          </Link>
          <button onClick={() => setMenu(false)} className="cursor-pointer text-[13px] uppercase tracking-[0.12em] hover:opacity-70" tabIndex={menu ? 0 : -1}>
            Close
          </button>
        </div>
        <div className="gutter grid flex-1 content-center gap-10 md:grid-cols-[1fr_auto]">
          <ul className="space-y-1">
            {links.map((l, i) => (
              <li key={l.href} className="overflow-hidden">
                <Link
                  href={l.href}
                  tabIndex={menu ? 0 : -1}
                  className={`group flex items-baseline gap-3 font-display text-[13vw] leading-[0.95] transition-transform duration-700 md:text-[7vw] ${
                    menu ? "translate-y-0" : "translate-y-full"
                  }`}
                  style={{ transitionDelay: menu ? `${150 + i * 60}ms` : "0ms" }}
                >
                  <span className="transition-colors group-hover:text-steez group-hover:italic">{l.label}</span>
                  {l.n !== undefined && <sup className="eyebrow text-[11px]">({l.n})</sup>}
                </Link>
              </li>
            ))}
            <li className="overflow-hidden">
              <button
                onClick={() => {
                  setMenu(false);
                  setOpen(true);
                }}
                tabIndex={menu ? 0 : -1}
                className={`group flex cursor-pointer items-baseline gap-3 font-display text-[13vw] leading-[0.95] transition-transform duration-700 md:text-[7vw] ${
                  menu ? "translate-y-0" : "translate-y-full"
                }`}
                style={{ transitionDelay: menu ? `${150 + links.length * 60}ms` : "0ms" }}
              >
                <span className="transition-colors group-hover:text-steez group-hover:italic">Bag</span>
                <sup className="eyebrow text-[11px]">({count})</sup>
              </button>
            </li>
          </ul>
          <div className="flex flex-col justify-end gap-2 text-sm text-ash md:items-end">
            <a href={site.instagram} target="_blank" rel="noreferrer" className="text-bone hover:text-steez" tabIndex={menu ? 0 : -1}>
              Instagram @{site.handle}
            </a>
            <span>Delivery nationwide</span>
            <span className="font-display text-2xl italic text-bone">{site.tagline}</span>
          </div>
        </div>
      </div>
    </>
  );
}
