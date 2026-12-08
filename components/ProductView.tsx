"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BoxIcon, ChatIcon, TruckIcon } from "./Icons";
import { useBag } from "./Bag";
import { categoryLabel, type Product } from "@/lib/products";
import { site } from "@/lib/site";

export function ProductView({ product: p }: { product: Product }) {
  const { add } = useBag();
  const [colour, setColour] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [nudge, setNudge] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const addRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = addRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const c = p.colours[colour];
  const gallery = c.image ? [c.image, ...p.images.filter((i) => i !== c.image)] : p.images;

  function onAdd() {
    if (!size) {
      addRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      setNudge(true);
      setTimeout(() => setNudge(false), 900);
      return;
    }
    add({ slug: p.slug, name: p.name, colour: c.name, size, image: gallery[0] });
  }

  return (
    <div className="grid md:grid-cols-[1.25fr_1fr]">
      <div className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto md:block md:overflow-visible">
        {gallery.map((src, i) => (
          <div key={src} className="relative aspect-[4/5] w-full shrink-0 snap-start bg-paper md:mb-1">
            <Image src={src} alt={`${p.name} – view ${i + 1}`} fill priority={i === 0} sizes="(min-width:768px) 56vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>

      <div className="gutter md:sticky md:top-0 md:h-svh md:pb-24 md:overflow-y-auto md:pt-32 pt-8 pb-12">
        <nav className="eyebrow flex gap-2">
          <Link href="/shop" className="hover:text-ink">Shop</Link>/
          <Link href={`/shop?c=${p.category}`} className="hover:text-ink">{categoryLabel(p.category)}</Link>
        </nav>
        <h1 className="mt-4 font-display text-6xl leading-[0.9] md:text-7xl">{p.name}</h1>
        <p className="mt-3 text-[13px] uppercase tracking-[0.14em] text-steez">DM for price</p>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/80">{p.description}</p>

        <div className="mt-8">
          <p className="eyebrow">
            Colour · <span className="text-ink">{c.name}</span>
          </p>
          <div className="mt-3 flex gap-2">
            {p.colours.map((x, i) => (
              <button
                key={x.name}
                onClick={() => setColour(i)}
                aria-label={x.name}
                aria-pressed={i === colour}
                className={`size-9 cursor-pointer rounded-full border-2 p-0.5 ${i === colour ? "border-ink" : "border-transparent"}`}
              >
                <span className="block size-full rounded-full border border-black/10" style={{ background: x.hex }} />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className={`eyebrow transition-colors ${nudge ? "text-steez" : ""}`}>Size {nudge && "· Pick a size"}</p>
          <div className={`mt-3 grid grid-cols-5 gap-2 ${nudge ? "animate-pulse" : ""}`}>
            {p.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`cursor-pointer rounded-full border py-2.5 text-[13px] transition ${
                  size === s ? "border-ink bg-ink text-cream" : "border-line hover:border-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          ref={addRef}
          onClick={onAdd}
          className="mt-6 w-full cursor-pointer rounded-full bg-steez py-4 text-[13px] uppercase tracking-[0.14em] text-cream transition hover:bg-ink"
        >
          {size ? `Add to bag · ${size}` : "Add to bag"}
        </button>
        <a
          href={site.dm}
          target="_blank"
          rel="noreferrer"
          className="mt-2 block w-full rounded-full border border-line py-4 text-center text-[13px] uppercase tracking-[0.14em] hover:border-ink"
        >
          Questions? DM @{site.handle}
        </a>

        <div className="mt-6 grid grid-cols-3 gap-2 text-center text-[11px] leading-snug text-mute">
          <div className="flex flex-col items-center gap-1.5 border border-line p-3"><TruckIcon />Nationwide delivery</div>
          <div className="flex flex-col items-center gap-1.5 border border-line p-3"><ChatIcon />Order via DM</div>
          <div className="flex flex-col items-center gap-1.5 border border-line p-3"><BoxIcon />Packed in the Steez bag</div>
        </div>

        <ul className="mt-8 divide-y divide-line border-y border-line text-sm">
          {p.features.map((f) => (
            <li key={f} className="flex items-center gap-3 py-3">
              <span className="text-steez">✦</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={`fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-line bg-cream/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg leading-tight">{p.name}</p>
          <p className="truncate text-xs text-mute">{c.name} · {size ?? "Pick a size"}</p>
        </div>
        <button onClick={onAdd} className="shrink-0 cursor-pointer rounded-full bg-steez px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-cream">
          Add to bag
        </button>
      </div>
    </div>
  );
}
