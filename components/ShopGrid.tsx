"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "./ProductCard";
import { categories, products, type Category } from "@/lib/products";

const sorts = { new: "Newest", az: "A–Z", za: "Z–A" } as const;
type Sort = keyof typeof sorts;

export function ShopGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const c = params.get("c") as Category | null;
  const sort = (params.get("sort") as Sort) || "new";
  const active = categories.find((x) => x.id === c);

  let list = active ? products.filter((p) => p.category === active.id) : [...products];
  if (sort === "new") list = [...list.filter((p) => p.isNew), ...list.filter((p) => !p.isNew)];
  if (sort === "az") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "za") list.sort((a, b) => b.name.localeCompare(a.name));

  const href = (cat?: string, s: string = sort) => {
    const q = new URLSearchParams();
    if (cat) q.set("c", cat);
    if (s !== "new") q.set("sort", s);
    const qs = q.toString();
    return `/shop${qs ? `?${qs}` : ""}`;
  };

  const pill = (on: boolean) =>
    `rounded-full border px-4 py-2 text-[12px] uppercase tracking-[0.12em] transition ${
      on ? "border-ink bg-ink text-cream" : "border-line text-ink hover:border-ink"
    }`;

  return (
    <>
      <div className="gutter pt-32 pb-8 md:pt-40">
        <p className="eyebrow">Shop · {list.length} pieces</p>
        <h1 className="mt-3 font-display text-[18vw] leading-[0.85] md:text-[10vw]">
          {active ? active.label : <>Shop <em className="text-steez">All</em></>}
        </h1>
        {active && <p className="mt-3 max-w-md text-mute">{active.line}</p>}
      </div>

      <div className="gutter sticky top-24 z-30 flex flex-wrap items-center justify-between gap-3 border-y border-line bg-cream/90 py-3 backdrop-blur">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
          <Link href={href()} className={pill(!active)} scroll={false}>
            All
          </Link>
          {categories.map((x) => (
            <Link key={x.id} href={href(x.id)} className={pill(active?.id === x.id)} scroll={false}>
              {x.label}
            </Link>
          ))}
        </div>
        <label className="flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-mute">
          Sort
          <select
            value={sort}
            onChange={(e) => router.replace(href(active?.id, e.target.value), { scroll: false })}
            className="cursor-pointer rounded-full border border-line bg-cream px-3 py-2 text-ink"
          >
            {Object.entries(sorts).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="gutter grid grid-cols-2 gap-x-3 gap-y-10 py-10 lg:grid-cols-4 md:gap-x-5">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i < 4} />
        ))}
      </div>
    </>
  );
}
