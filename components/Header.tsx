"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useBag } from "./Bag";
import { Logo } from "./Logo";
import { BagIcon, CloseIcon, InstagramIcon, MenuIcon, ArrowIcon } from "./Icons";
import { categories, products, byCategory } from "@/lib/products";
import { site } from "@/lib/site";

const announcements = ["Nationwide delivery across Nigeria", "Order in 2 minutes via Instagram DM", "New drop is live: Always Stay Steezy"];

export function Header() {
  const { count, setOpen } = useBag();
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ann, setAnn] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    setMenu(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  useEffect(() => {
    const t = setInterval(() => setAnn((a) => (a + 1) % announcements.length), 3800);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      setHidden(y > 240 && y > last);
      last = y;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setMega(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const navLink = "relative py-2 text-[12px] font-medium uppercase tracking-[0.14em] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${hidden && !mega ? "-translate-y-full" : ""}`}
        onMouseLeave={() => setMega(false)}
      >
        {/* Announcement bar */}
        <div className="flex h-8 items-center justify-center overflow-hidden bg-ink text-cream">
          <p key={ann} className="fade-up font-mono text-[10.5px] uppercase tracking-[0.18em]">
            <span className="mr-2 text-steez">✦</span>
            {announcements[ann]}
          </p>
        </div>

        {/* Main bar */}
        <div
          className={`gutter relative grid h-16 grid-cols-[1fr_auto_1fr] items-center border-b transition-colors duration-300 ${
            scrolled || mega ? "border-line bg-cream/90 backdrop-blur-md" : "border-transparent bg-cream"
          }`}
        >
          {/* Left: desktop nav / mobile burger */}
          <nav className="flex items-center gap-7">
            <button onClick={() => setMenu(true)} className="-ml-1 cursor-pointer p-1 md:hidden" aria-label="Open menu" aria-expanded={menu}>
              <MenuIcon className="size-6" />
            </button>
            <div className="hidden items-center gap-7 md:flex">
              <button onMouseEnter={() => setMega(true)} onClick={() => setMega((m) => !m)} className={`${navLink} cursor-pointer`} aria-expanded={mega}>
                Shop
              </button>
              <Link href="/shop?sort=new" onMouseEnter={() => setMega(false)} className={navLink}>
                New In
              </Link>
              <Link href="/shop?c=sets" onMouseEnter={() => setMega(false)} className={navLink}>
                Sets
              </Link>
              <Link href="/about" onMouseEnter={() => setMega(false)} className={navLink}>
                Our Story
              </Link>
            </div>
          </nav>

          <Link href="/" aria-label="O3 Steez home" className="text-[18px] md:text-[20px]">
            <Logo />
          </Link>

          <div className="flex items-center justify-end gap-4 md:gap-6">
            <a href={site.instagram} target="_blank" rel="noreferrer" className={`${navLink} hidden items-center gap-2 lg:flex`}>
              <InstagramIcon className="size-4" /> @{site.handle}
            </a>
            <button onClick={() => setOpen(true)} className="relative flex cursor-pointer items-center gap-2 p-1" aria-label={`Bag, ${count} items`}>
              <BagIcon className="size-6" />
              <span className="hidden text-[12px] font-medium uppercase tracking-[0.14em] md:inline">Bag</span>
              <span
                className={`absolute -top-0.5 left-4 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[10px] font-semibold transition md:static md:ml-[-2px] ${
                  count ? "bg-steez text-cream" : "bg-ink/10 text-ink md:bg-transparent"
                }`}
              >
                {count}
              </span>
            </button>
          </div>

          {/* Mega menu */}
          <div
            className={`absolute inset-x-0 top-full hidden border-b border-line bg-cream transition-[opacity,transform] duration-300 md:block ${
              mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
            }`}
          >
            <div className="gutter grid grid-cols-[220px_1fr] gap-10 py-8">
              <ul className="space-y-3">
                <li>
                  <Link href="/shop" className="group flex items-center justify-between font-display text-3xl hover:text-steez">
                    Shop all <sup className="eyebrow">{products.length}</sup>
                  </Link>
                </li>
                {categories.map((c) => (
                  <li key={c.id}>
                    <Link href={`/shop?c=${c.id}`} className="flex items-center justify-between font-display text-3xl hover:text-steez hover:italic">
                      {c.label} <sup className="eyebrow">{byCategory(c.id).length}</sup>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-4 gap-3">
                {categories.map((c) => (
                  <Link key={c.id} href={`/shop?c=${c.id}`} className="group relative aspect-[4/5] overflow-hidden bg-paper">
                    <Image src={c.image} alt={c.label} fill sizes="20vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-ink/70 to-transparent p-3 pt-10 text-[12px] uppercase tracking-[0.14em] text-cream">
                      {c.label} <ArrowIcon />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <div className={`fixed inset-0 z-[60] md:hidden ${menu ? "" : "pointer-events-none"}`} aria-hidden={!menu}>
        <div onClick={() => setMenu(false)} className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-500 ${menu ? "opacity-100" : "opacity-0"}`} />
        <aside
          className={`linen absolute inset-y-0 left-0 flex w-[88%] max-w-[420px] flex-col transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${
            menu ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-4">
            <Logo className="text-[18px]" />
            <button onClick={() => setMenu(false)} className="cursor-pointer p-1" aria-label="Close menu" tabIndex={menu ? 0 : -1}>
              <CloseIcon className="size-6" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <div className="grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <Link key={c.id} href={`/shop?c=${c.id}`} tabIndex={menu ? 0 : -1} className="relative aspect-square overflow-hidden bg-paper">
                  <Image src={c.image} alt={c.label} fill sizes="45vw" className="object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-2.5 pt-8 text-[11px] uppercase tracking-[0.14em] text-cream">
                    {c.label}
                  </span>
                </Link>
              ))}
            </div>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {[
                ["/shop", "Shop all", products.length],
                ["/shop?sort=new", "New in"],
                ["/about", "Our story"],
              ].map(([href, label, n]) => (
                <li key={href as string}>
                  <Link href={href as string} tabIndex={menu ? 0 : -1} className="flex items-center justify-between py-4 font-display text-3xl">
                    {label}
                    {n ? <span className="eyebrow">{n}</span> : <ArrowIcon />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2 border-t border-line p-4">
            <a
              href={site.dm}
              target="_blank"
              rel="noreferrer"
              tabIndex={menu ? 0 : -1}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[12px] uppercase tracking-[0.14em] text-cream"
            >
              <InstagramIcon className="size-4" /> DM @{site.handle}
            </a>
            <p className="text-center text-xs text-mute">Nationwide delivery · Sizes S–XXL</p>
          </div>
        </aside>
      </div>
    </>
  );
}
