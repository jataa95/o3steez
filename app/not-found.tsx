import Link from "next/link";

export default function NotFound() {
  return (
    <section className="gutter flex min-h-svh flex-col items-start justify-center gap-6">
      <p className="eyebrow">404</p>
      <h1 className="font-display text-[18vw] leading-[0.85] md:text-[10vw]">Not <em className="text-steez">Steezy.</em></h1>
      <p className="text-ash">This page doesn&apos;t exist.</p>
      <Link href="/shop" className="rounded-full bg-bone px-6 py-3 text-[13px] uppercase tracking-[0.12em] text-ink hover:bg-steez hover:text-bone">
        Shop the collection
      </Link>
    </section>
  );
}
