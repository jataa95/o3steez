import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/ProductView";
import { ProductCard } from "@/components/ProductCard";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.blurb, openGraph: { images: [p.images[0]] } };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const more = [...products.filter((x) => x.slug !== p.slug && x.category === p.category), ...products.filter((x) => x.category !== p.category)].slice(0, 4);

  return (
    <>
      <ProductView product={p} />
      <section className="gutter border-t border-line py-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-5xl md:text-7xl">More <em className="text-steez">Pieces</em></h2>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
          {more.map((x) => (
            <ProductCard key={x.slug} product={x} />
          ))}
        </div>
      </section>
    </>
  );
}
