"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useBag } from "./Bag";
import { site } from "@/lib/site";

export function BagDrawer() {
  const { items, count, open, setOpen, setQty, remove, clear } = useBag();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const message = [
    `Hi O3 Steez! I'd like to order:`,
    ...items.map((i, n) => `${n + 1}. ${i.name} (${i.colour}, ${i.size}) x${i.qty}`),
    ``,
    `Please send me the price and delivery details. Thank you!`,
  ].join("\n");

  async function order() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {}
    window.open(site.dm, "_blank", "noopener");
  }

  return (
    <div className={`fixed inset-0 z-[70] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-label="Your bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col border-l border-line bg-cream transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <span className="font-display text-2xl">Your bag <sup className="eyebrow">{count}</sup></span>
          <button onClick={() => setOpen(false)} className="cursor-pointer text-[13px] uppercase tracking-[0.12em] hover:opacity-70" tabIndex={open ? 0 : -1}>
            Close
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <p className="font-display text-4xl">Your bag is empty.</p>
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="rounded-full bg-ink px-6 py-3 text-[13px] uppercase tracking-[0.12em] text-cream hover:bg-steez"
            >
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto">
              {items.map((i, n) => (
                <li key={`${i.slug}-${i.colour}-${i.size}`} className="flex gap-4 p-5">
                  <Link href={`/shop/${i.slug}`} onClick={() => setOpen(false)} className="relative h-28 w-22 shrink-0 overflow-hidden bg-paper">
                    <Image src={i.image} alt={i.name} fill sizes="88px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <p className="font-display text-xl leading-tight">{i.name}</p>
                      <button onClick={() => remove(n)} className="eyebrow cursor-pointer hover:text-steez" tabIndex={open ? 0 : -1}>
                        Remove
                      </button>
                    </div>
                    <p className="mt-1 text-sm text-mute">
                      {i.colour} · {i.size}
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-line">
                        <button onClick={() => setQty(n, i.qty - 1)} className="size-8 cursor-pointer" aria-label="Decrease" tabIndex={open ? 0 : -1}>
                          −
                        </button>
                        <span className="w-6 text-center text-sm">{i.qty}</span>
                        <button onClick={() => setQty(n, i.qty + 1)} className="size-8 cursor-pointer" aria-label="Increase" tabIndex={open ? 0 : -1}>
                          +
                        </button>
                      </div>
                      <span className="eyebrow">DM for price</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-line p-5">
              <p className="text-sm text-mute">
                Tap <span className="text-ink">Order on Instagram</span>. We copy your order so you can paste it straight into the DM to @{site.handle}.
              </p>
              <button
                onClick={order}
                tabIndex={open ? 0 : -1}
                className="w-full cursor-pointer rounded-full bg-steez py-4 text-[13px] uppercase tracking-[0.12em] text-cream hover:bg-ink"
              >
                {copied ? "Order copied. Paste it in the DM" : "Order on Instagram"}
              </button>
              <p className="text-center text-xs text-mute">Nationwide delivery · Payment confirmed in the DM</p>
              <button onClick={clear} className="eyebrow w-full cursor-pointer py-1 hover:text-ink" tabIndex={open ? 0 : -1}>
                Clear bag
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
