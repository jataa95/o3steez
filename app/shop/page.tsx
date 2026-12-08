import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopGrid } from "@/components/ShopGrid";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="h-svh" />}>
      <ShopGrid />
    </Suspense>
  );
}
