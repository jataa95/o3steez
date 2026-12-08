"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useBag } from "./Bag";
import { categoryLabel, type Product } from "@/lib/products";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { add } = useBag();
  const [quick, setQuick] = useState(false);
  const p = product;
  const [a, b] = p.images;

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-paper">
        <Link href={`/shop/${p.slug}`} aria-label={p.name}>
          <Image
            src={a}
            alt={p.name}
            fill
            priority={priority}
            sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
            className={`object-cover transition duration-700 group-hover:scale-[1.03] ${b ? "group-hover:opacity-0" : ""}`}
          />
          {b && (
            <Image
              src={b}
              alt=""
              fill
              sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
              className="object-cover opacity-0 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
            />
          )}
        </Link>
        {p.isNew && (
          <span className="absolute top-3 left-3 rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cream">
            New in
          </span>
        )}
        <div className="absolute inset-x-3 bottom-3">
          {quick ? (
            <div className="flex items-center gap-1 rounded-full bg-cream p-1 text-ink shadow-lg">
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    add({ slug: p.slug, name: p.name, colour: p.colours[0].name, size: s, image: a });
                    setQuick(false);
                  }}
                  className="flex-1 cursor-pointer rounded-full py-2 text-[11px] font-medium hover:bg-ink hover:text-cream"
                >
                  {s}
                </button>
              ))}
              <button onClick={() => setQuick(false)} className="cursor-pointer px-2 text-mute" aria-label="Close sizes">
                ✕
              </button>
            </div>
          ) : (
            <button
              onClick={() => setQuick(true)}
              className="w-full cursor-pointer rounded-full bg-cream/90 py-2.5 text-[11px] uppercase tracking-[0.14em] text-ink backdrop-blur hover:bg-ink hover:text-cream transition md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
            >
              Quick add +
            </button>
          )}
        </div>
      </div>
      <Link href={`/shop/${p.slug}`} className="mt-3 block">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <h3 className="font-display text-[20px] leading-tight group-hover:italic sm:text-[22px]">{p.name}</h3>
          <span className="eyebrow shrink-0 text-steez sm:text-mute">DM for price</span>
        </div>
        <p className="mt-1 text-[13px] text-mute">
          {categoryLabel(p.category)} · {p.colours.length} colour{p.colours.length > 1 ? "s" : ""} · {p.sizes[0]}–{p.sizes[p.sizes.length - 1]}
        </p>
      </Link>
    </article>
  );
}
