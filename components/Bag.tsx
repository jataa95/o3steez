"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type BagItem = { slug: string; name: string; colour: string; size: string; qty: number; image: string };

type BagCtx = {
  items: BagItem[];
  count: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<BagItem, "qty">) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
  clear: () => void;
};

const Ctx = createContext<BagCtx | null>(null);
const KEY = "o3steez-bag";

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const add = useCallback((item: Omit<BagItem, "qty">) => {
    setItems((prev) => {
      const i = prev.findIndex((p) => p.slug === item.slug && p.colour === item.colour && p.size === item.size);
      if (i > -1) return prev.map((p, j) => (j === i ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { ...item, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback(
    (i: number, qty: number) =>
      setItems((prev) => (qty < 1 ? prev.filter((_, j) => j !== i) : prev.map((p, j) => (j === i ? { ...p, qty } : p)))),
    []
  );
  const remove = useCallback((i: number) => setItems((prev) => prev.filter((_, j) => j !== i)), []);
  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const value = useMemo(
    () => ({ items, count, open, setOpen, add, setQty, remove, clear }),
    [items, count, open, add, setQty, remove, clear]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useBag must be used inside BagProvider");
  return c;
}
