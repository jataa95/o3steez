import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/Marquee";
import { Preloader } from "@/components/Preloader";
import { ProductCard } from "@/components/ProductCard";
import { Reveal, SplitText } from "@/components/Reveal";
import { ArrowIcon, BoxIcon, ChatIcon, InstagramIcon, RulerIcon, TruckIcon } from "@/components/Icons";
import { categories, byCategory, getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";

const spotlight = ["panel-tracksuit", "steezy-jersey", "workwear-jacket"].map((s) => getProduct(s)!);
const look = ["steez-sleeveless-tee", "wide-drawstring-pants"].map((s) => getProduct(s)!);

const street = [
  "red-crew-rocks-3",
  "stadium-steps-crew-1",
  "pink-tracksuit-aerial",
  "always-stay-steezy-backs",
  "blue-tracksuit-court-2",
  "steezy-girl-red-pants",
];

const faqs = [
  ["How do I order?", "Add your pieces to the bag and tap Order on Instagram. Your order is copied, so you just paste it into our DM and we take it from there."],
  ["Do you deliver nationwide?", "Yes. We deliver anywhere in Nigeria. Send your location in the DM and we'll confirm the delivery fee and timing."],
  ["How do I pay?", "Once we confirm your pieces, sizes and delivery in the DM, we send you payment details."],
  ["How do the sizes run?", "Most pieces come in S–XXL with a relaxed, oversized fit. Not sure? DM us your height and usual size and we'll help."],
];

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[12px] font-medium uppercase tracking-[0.16em] transition";

export default function Home() {
  const newIn = products.filter((p) => p.isNew);

  return (
    <>
      <Preloader />

      {/* HERO — street film */}
      <section className="relative mt-24 h-[calc(100svh-6rem)] min-h-[560px] md:grid md:grid-cols-[1fr_auto] md:gap-0">
        <div className="absolute inset-0 overflow-hidden bg-ink md:relative md:order-2 md:aspect-[4/5] md:h-full">
          <video
            data-hero
            className="size-full object-cover"
            src="/media/hero-street.mp4"
            poster="/media/hero-street-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent md:hidden" />
          <p className="absolute top-4 right-4 hidden items-center gap-2 rounded-full bg-cream/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink backdrop-blur md:flex">
            <span className="size-1.5 animate-pulse rounded-full bg-steez" /> The street film
          </p>
        </div>

        <div className="gutter relative z-10 flex h-full flex-col justify-end pb-8 text-cream md:order-1 md:justify-center md:pb-0 md:text-ink">
          <div className="md:pl-[4vw]">
            <p className="eyebrow fade-up !text-current opacity-80" style={{ animationDelay: "150ms" }}>
              New drop · {newIn.length} pieces · Made in Nigeria
            </p>
            <h1 className="mt-4 font-display text-[19vw] leading-[0.82] tracking-[-0.01em] md:text-[clamp(4.5rem,9.5vw,10rem)]">
              <SplitText text="Always Stay" delay={250} />
              <br />
              <em className="text-steez">
                <SplitText text="Steezy." delay={600} />
              </em>
            </h1>
            <p className="fade-up mt-5 max-w-sm text-[15px] leading-relaxed opacity-85" style={{ animationDelay: "900ms" }}>
              Streetwear with high-level steez. Jerseys, sets and denim built for impact.
            </p>
            <div className="fade-up mt-7 flex w-full max-w-[320px] flex-col gap-2.5" style={{ animationDelay: "1050ms" }}>
              <Link href="/shop" className={`${btn} bg-steez text-cream hover:bg-ink md:hover:bg-ink`}>
                Shop the drop <ArrowIcon />
              </Link>
              <a
                href={site.dm}
                target="_blank"
                rel="noreferrer"
                className={`${btn} border border-cream/50 text-cream backdrop-blur hover:bg-cream hover:text-ink md:border-ink/25 md:text-ink md:hover:border-ink md:hover:bg-ink md:hover:text-cream`}
              >
                <InstagramIcon className="size-4" /> Order on Instagram
              </a>
            </div>
            <p className="fade-up mt-6 flex items-center gap-2 text-xs opacity-75" style={{ animationDelay: "1200ms" }}>
              <InstagramIcon className="size-4 text-steez" /> 1.1K+ steezy people on Instagram
            </p>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-line">
        <ul className="grid grid-cols-2 md:grid-cols-4">
          {[
            [TruckIcon, "Nationwide delivery", "Anywhere in Nigeria"],
            [ChatIcon, "Order by DM", "Takes about 2 minutes"],
            [BoxIcon, "The Steez bag", "Every order, packed right"],
            [RulerIcon, "Sizes S–XXL", "Relaxed, oversized fits"],
          ].map(([Icon, t, d], i) => {
            const I = Icon as typeof TruckIcon;
            return (
              <li key={t as string} className={`flex items-center gap-3 px-4 py-5 md:justify-center md:px-6 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
                <I className="size-6 shrink-0 text-steez" />
                <div>
                  <p className="text-[13px] font-medium">{t as string}</p>
                  <p className="text-xs text-mute">{d as string}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* NEW IN */}
      <section className="gutter py-20 md:py-28">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Just dropped</p>
            <h2 className="mt-2 font-display text-6xl leading-[0.9] md:text-8xl">
              New <em className="text-steez">In</em>
            </h2>
          </div>
          <Link href="/shop" className="group hidden items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] md:flex">
            Shop all {products.length} pieces <ArrowIcon className="size-4 transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
          {newIn.slice(0, 4).map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <Link href="/shop" className={`${btn} mt-10 w-full border border-ink md:hidden`}>
          Shop all {products.length} pieces
        </Link>
      </section>

      <Marquee />

      {/* SHOP THE LOOK */}
      <section className="grid md:grid-cols-2">
        <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[90svh]">
          <Image src="/media/steez-tank-bag-duo.webp" alt="The red set" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          <span className="absolute top-4 left-4 rounded-full bg-cream px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em]">Shop the look</span>
        </div>
        <div className="linen gutter flex flex-col justify-center py-14 md:px-[5vw]">
          <p className="eyebrow">The red set</p>
          <h2 className="mt-2 font-display text-6xl leading-[0.9] md:text-7xl">
            White tee, <em className="text-steez">red legs.</em>
          </h2>
          <p className="mt-4 max-w-md text-mute">Our most-worn pairing: the sleeveless STEEZ tee with the wide drawstring pants. Get both and you&apos;re set.</p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {look.map((p) => (
              <li key={p.slug}>
                <Link href={`/shop/${p.slug}`} className="group flex items-center gap-4 py-4">
                  <span className="relative h-24 w-20 shrink-0 overflow-hidden bg-paper">
                    <Image src={p.images[0]} alt={p.name} fill sizes="80px" className="object-cover" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-2xl group-hover:italic">{p.name}</span>
                    <span className="text-xs uppercase tracking-[0.14em] text-steez">DM for price</span>
                  </span>
                  <span className="grid size-10 place-items-center rounded-full border border-line transition group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={`/shop/${look[0].slug}`} className={`${btn} mt-8 self-start bg-ink text-cream hover:bg-steez`}>
            Shop the look <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="gutter py-20 md:py-28">
        <Reveal className="mb-10 flex items-end justify-between">
          <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">
            Shop by <em className="text-steez">fit</em>
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 80}>
              <Link href={`/shop?c=${c.id}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-paper">
                  <Image src={c.image} alt={c.label} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-1000 group-hover:scale-105" />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <h3 className="font-display text-3xl group-hover:italic md:text-4xl">{c.label}</h3>
                  <span className="eyebrow">{byCategory(c.id).length} pcs</span>
                </div>
                <p className="mt-1 hidden text-sm text-mute md:block">{c.line}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SPOTLIGHTS */}
      <section className="relative border-t border-line">
        {spotlight.map((p, i) => (
          <article key={p.slug} className="sticky top-0 grid min-h-svh border-b border-line bg-cream md:grid-cols-2">
            <div className={`relative min-h-[60svh] md:min-h-svh ${i % 2 ? "md:order-2" : ""}`}>
              <Image src={p.images[0]} alt={p.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="linen gutter flex flex-col justify-center gap-5 py-12 md:px-[5vw]">
              <p className="eyebrow">
                Bestseller <span className="text-ink">{String(i + 1).padStart(2, "0")}</span>/{String(spotlight.length).padStart(2, "0")}
              </p>
              <h3 className="font-display text-6xl leading-[0.9] md:text-8xl">{p.name}</h3>
              <div className="flex flex-wrap items-center gap-2">
                {p.colours.map((c) => (
                  <span key={c.name} className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs">
                    <span className="size-3 rounded-full border border-black/10" style={{ background: c.hex }} />
                    {c.name}
                  </span>
                ))}
              </div>
              <p className="max-w-md text-mute">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                <Link href={`/shop/${p.slug}`} className={`${btn} bg-ink text-cream hover:bg-steez`}>
                  Shop this piece <ArrowIcon />
                </Link>
                <Link href={`/shop?c=${p.category}`} className={`${btn} border border-line hover:border-ink`}>
                  All {categories.find((c) => c.id === p.category)?.label.toLowerCase()}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* VIDEO MASKED TEXT */}
      <section className="relative overflow-hidden">
        <video className="absolute inset-0 size-full object-cover" src="/media/hero-street.mp4" autoPlay muted loop playsInline preload="none" />
        <div className="video-text relative flex min-h-[80svh] flex-col justify-center bg-black py-20 text-white">
          <h2 className="gutter font-sans text-[21vw] font-black uppercase italic leading-[0.8] tracking-tight md:text-[17vw]">
            Built
            <br />
            for Impact
          </h2>
        </div>
        <p className="gutter absolute bottom-6 left-0 max-w-sm text-sm text-cream/80">
          Pieces made for people who move with intent. Caution: authentic energy.
        </p>
      </section>

      {/* COMMUNITY */}
      <section className="gutter py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
          <Reveal className="md:sticky md:top-32 md:self-start">
            <p className="eyebrow">Seen on the streets</p>
            <h2 className="mt-2 font-display text-6xl leading-[0.9] md:text-7xl">
              Join the <em className="text-steez">crew.</em>
            </h2>
            <dl className="mt-8 grid grid-cols-2 border-y border-line">
              <div className="py-5">
                <dt className="eyebrow">Followers</dt>
                <dd className="font-display text-5xl">1.1K+</dd>
              </div>
              <div className="border-l border-line py-5 pl-5">
                <dt className="eyebrow">Posts</dt>
                <dd className="font-display text-5xl">80+</dd>
              </div>
            </dl>
            <p className="mt-6 max-w-sm text-mute">Tag @{site.handle} in your fit and you might end up on our page.</p>
            <a href={site.instagram} target="_blank" rel="noreferrer" className={`${btn} mt-6 bg-ink text-cream hover:bg-steez`}>
              <InstagramIcon className="size-4" /> Follow @{site.handle}
            </a>
          </Reveal>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
            {street.map((f, i) => (
              <a
                key={f}
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className={`group relative aspect-[4/5] overflow-hidden bg-paper ${i === 1 ? "md:translate-y-10" : ""} ${i === 4 ? "md:translate-y-10" : ""}`}
              >
                <Image src={`/media/${f}.webp`} alt="O3 Steez on the street" fill sizes="(min-width:768px) 22vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 text-cream opacity-0 transition group-hover:bg-ink/30 group-hover:opacity-100">
                  <InstagramIcon className="size-7" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="linen border-y border-line">
        <div className="gutter py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
            <Reveal>
              <p className="eyebrow">No checkout. Just DM.</p>
              <h2 className="mt-2 font-display text-6xl leading-[0.9] md:text-7xl">
                How to <em className="text-steez">order</em>
              </h2>
            </Reveal>
            <ol className="grid gap-px border border-line bg-line md:grid-cols-3">
              {[
                ["Add to bag", "Pick your pieces, colour and size. Your bag is saved on this device."],
                ["Send your order", "Tap Order on Instagram. We copy your order so you can paste it straight into the DM."],
                ["Receive it bagged", "We confirm everything in the DM, then deliver your pieces anywhere in Nigeria in the Steez bag."],
              ].map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 100} className="bg-cream p-6 md:p-8">
                  <span className="font-display text-6xl text-steez">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 text-lg font-medium">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{d}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="mt-20 grid gap-10 md:grid-cols-[1fr_2fr]">
            <h2 className="font-display text-5xl leading-[0.9] md:text-6xl">
              Good to <em className="text-steez">know</em>
            </h2>
            <div className="divide-y divide-line border-y border-line">
              {faqs.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-xl transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-xl text-mute">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <Image src="/media/stadium-steps-crew-2.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="gutter relative flex min-h-[80svh] flex-col items-center justify-center py-24 text-center text-cream">
          <p className="eyebrow !text-cream/80">High level steez</p>
          <h2 className="mt-4 font-display text-[15vw] leading-[0.85] md:text-[9vw]">
            Are you ready to
            <br />
            <em className="text-steez">Stay Steezy?</em>
          </h2>
          <div className="mt-10 flex w-full max-w-[320px] flex-col gap-2.5">
            <Link href="/shop" className={`${btn} bg-cream text-ink hover:bg-steez hover:text-cream`}>
              Shop the collection <ArrowIcon />
            </Link>
            <a href={site.dm} target="_blank" rel="noreferrer" className={`${btn} border border-cream/50 hover:bg-cream hover:text-ink`}>
              <InstagramIcon className="size-4" /> Send us a DM
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
