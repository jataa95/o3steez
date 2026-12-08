import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { Reveal, SplitText } from "@/components/Reveal";
import { categories, byCategory, getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

const spotlight = ["steez-sleeveless-tee", "panel-tracksuit", "steezy-jersey", "workwear-jacket"]
  .map((s) => getProduct(s)!)
  .filter(Boolean);

const lookbook = [
  "red-crew-rocks-3",
  "stadium-steps-crew-1",
  "pink-tracksuit-aerial",
  "steez-tank-pair-bag",
  "blue-tracksuit-court-2",
  "always-stay-steezy-backs",
  "grey-tracksuit-wall-duo",
  "stitched-denim-set-collage",
  "steezy-girl-red-pants",
  "khaki-jacket-collage",
];

const btn =
  "inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[12px] uppercase tracking-[0.14em] transition";

export default function Home() {
  const newIn = products.filter((p) => p.isNew);

  return (
    <>
      {/* HERO */}
      <section className="relative flex h-svh min-h-[620px] items-end overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3">
          {["red-crew-wall", "steez-tank-portrait", "grey-tracksuit-rooftop-lean"].map((f, i) => (
            <div key={f} className={`relative ${i === 1 ? "" : "hidden md:block"}`}>
              <Image src={`/media/${f}.webp`} alt="" fill priority sizes="(min-width:768px) 34vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        <div className="gutter relative w-full pb-10 md:pb-14">
          <p className="eyebrow fade-up text-bone/80" style={{ animationDelay: "200ms" }}>
            New season · {newIn.length} pieces
          </p>
          <h1 className="mt-3 font-display text-[19vw] leading-[0.82] md:text-[12.5vw]">
            <SplitText text="Always Stay" delay={300} />
            <br />
            <em className="text-steez">
              <SplitText text="Steezy." delay={650} />
            </em>
          </h1>
          <div className="fade-up mt-7 flex flex-wrap gap-2" style={{ animationDelay: "1100ms" }}>
            <Link href="/shop" className={`${btn} bg-bone text-ink hover:bg-steez hover:text-bone`}>
              Shop now
            </Link>
            {categories.slice(0, 3).map((c) => (
              <Link key={c.id} href={`/shop?c=${c.id}`} className={`${btn} border border-bone/30 backdrop-blur hover:border-bone`}>
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* NEW IN */}
      <section className="gutter py-20 md:py-28">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Just dropped</p>
            <h2 className="mt-2 font-display text-6xl leading-[0.9] md:text-8xl">
              New <em className="text-steez">In</em>
            </h2>
          </div>
          <Link href="/shop" className="eyebrow text-bone underline-offset-4 hover:underline">
            View all ({products.length}) →
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
          {newIn.slice(0, 4).map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CATEGORY TILES */}
      <section className="grid grid-cols-1 gap-1 md:grid-cols-2">
        {categories.map((c) => (
          <Link key={c.id} href={`/shop?c=${c.id}`} className="group relative block aspect-[4/5] overflow-hidden md:aspect-[5/6]">
            <Image src={c.image} alt={c.label} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="gutter absolute inset-x-0 bottom-0 flex items-end justify-between pb-6">
              <div>
                <p className="eyebrow text-bone/70">{byCategory(c.id).length} pieces</p>
                <h3 className="font-display text-6xl leading-none group-hover:italic md:text-8xl">{c.label}</h3>
              </div>
              <span className={`${btn} bg-bone text-ink group-hover:bg-steez group-hover:text-bone`}>Shop</span>
            </div>
          </Link>
        ))}
      </section>

      {/* SPOTLIGHTS */}
      <section className="relative">
        {spotlight.map((p, i) => (
          <article key={p.slug} className="sticky top-0 grid min-h-svh border-t border-line bg-ink md:grid-cols-2">
            <div className="relative min-h-[60svh] md:min-h-svh">
              <Image src={p.images[0]} alt={p.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="gutter weave flex flex-col justify-center gap-5 py-10">
              <p className="eyebrow">
                Spotlight <span className="text-bone">{String(i + 1).padStart(2, "0")}</span>/{String(spotlight.length).padStart(2, "0")}
              </p>
              <h3 className="font-display text-6xl leading-[0.9] md:text-8xl">{p.name}</h3>
              <p className="text-[13px] uppercase tracking-[0.14em] text-steez">
                DM for price · {p.colours.map((c) => c.name).join(", ")}
              </p>
              <p className="max-w-md text-bone/75">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                <Link href={`/shop/${p.slug}`} className={`${btn} bg-bone text-ink hover:bg-steez hover:text-bone`}>
                  Shop this piece
                </Link>
                <Link href={`/shop?c=${p.category}`} className={`${btn} border border-line hover:border-bone`}>
                  All {categories.find((c) => c.id === p.category)?.label.toLowerCase()}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* VIDEO MASKED TEXT */}
      <section className="relative overflow-hidden border-t border-line">
        <video
          className="absolute inset-0 size-full object-cover"
          src="/media/steez-film.mp4"
          poster="/media/steez-film-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="video-text relative flex min-h-[80svh] flex-col justify-center bg-black py-20 text-white">
          <h2 className="gutter font-sans text-[21vw] font-black uppercase italic leading-[0.8] tracking-tight md:text-[17vw]">
            Built
            <br />
            for Impact
          </h2>
        </div>
        <p className="gutter absolute bottom-6 left-0 max-w-sm text-sm text-bone/80">
          Pieces made for people who move with intent. Caution: authentic energy.
        </p>
      </section>

      {/* LOOKBOOK */}
      <section className="py-20 md:py-28">
        <Reveal className="gutter mb-8 flex items-end justify-between">
          <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">
            The <em className="text-steez">Lookbook</em>
          </h2>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="eyebrow text-bone hover:underline">
            @{site.handle} →
          </a>
        </Reveal>
        <div className="no-scrollbar gutter flex snap-x gap-2 overflow-x-auto">
          {lookbook.map((f) => (
            <div key={f} className="relative aspect-[4/5] w-[72vw] shrink-0 snap-start overflow-hidden bg-coal sm:w-[42vw] lg:w-[26vw]">
              <Image src={`/media/${f}.webp`} alt="O3 Steez lookbook" fill sizes="(min-width:1024px) 26vw, 72vw" className="object-cover transition duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="gutter border-t border-line py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <Reveal>
            <p className="eyebrow">No checkout. Just DM.</p>
            <h2 className="mt-2 font-display text-6xl leading-[0.9] md:text-8xl">
              How to <em className="text-steez">order</em>
            </h2>
            <a href={site.dm} target="_blank" rel="noreferrer" className={`${btn} mt-8 border border-line hover:border-bone`}>
              Questions? Send a DM
            </a>
          </Reveal>
          <ol className="grid gap-px border border-line bg-line md:grid-cols-3">
            {[
              ["Add to bag", "Pick your pieces, colour and size. Your bag is saved on this device."],
              ["Send your order", "Tap Order on Instagram. We copy your order so you can paste it straight into the DM."],
              ["Receive it bagged", "We confirm the price and delivery, then send your pieces anywhere in Nigeria in the Steez bag."],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 100} className="bg-ink p-6 md:p-8">
                <span className="font-display text-6xl text-steez">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-lg font-medium">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-line">
        <Image src="/media/stadium-steps-crew-2.webp" alt="" fill sizes="100vw" className="object-cover opacity-35" />
        <div className="gutter relative flex min-h-[80svh] flex-col items-center justify-center py-24 text-center">
          <p className="eyebrow text-bone/80">High level steez</p>
          <h2 className="mt-4 font-display text-[15vw] leading-[0.85] md:text-[9vw]">
            Are you ready to
            <br />
            <em className="text-steez">Stay Steezy?</em>
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            <Link href="/shop" className={`${btn} bg-bone text-ink hover:bg-steez hover:text-bone`}>
              Shop the collection
            </Link>
            <a href={site.dm} target="_blank" rel="noreferrer" className={`${btn} border border-bone/40 hover:border-bone`}>
              Send us a DM
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
