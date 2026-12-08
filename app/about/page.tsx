import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Our Story" };

const points = [
  ["Built for impact", "Each piece starts with a statement: a loud colour, a sharp print or a cut that changes how you carry yourself."],
  ["Authentic energy", "We design from the street up. Our shoots are our friends, our city and our crew, in the clothes they really wear."],
  ["Made to match", "Our sets, jerseys and denim are made to work together, so one piece leads straight to the next."],
  ["Order by DM", "No checkout pages and no bots. Send us a message, we talk you through it and deliver your order nationwide in the Steez bag."],
];

export default function About() {
  return (
    <>
      <section className="gutter pt-28 pb-12 md:pt-36">
        <p className="eyebrow fade-up">Our story</p>
        <h1 className="fade-up mt-3 font-display text-[16vw] leading-[0.85] md:text-[9vw]" style={{ animationDelay: "120ms" }}>
          High level <em className="text-steez">steez.</em>
        </h1>
        <p className="fade-up mt-6 max-w-xl text-lg text-bone/80" style={{ animationDelay: "240ms" }}>
          O3 Steez is a Nigerian streetwear label made for people who move with intent. Our motto is simple:
          <em className="font-display text-2xl text-bone"> {site.tagline}.</em>
        </p>
      </section>

      <section className="relative aspect-[4/5] md:aspect-[21/9]">
        <Image src="/media/steez-cover-trio.webp" alt="The O3 Steez crew" fill priority sizes="100vw" className="object-cover object-[50%_30%]" />
      </section>

      <section className="gutter grid gap-px border-y border-line bg-line md:grid-cols-2">
        {points.map(([t, d], i) => (
          <Reveal key={t} delay={(i % 2) * 100} className="bg-ink px-2 py-10 md:p-12">
            <span className="font-display text-7xl text-steez">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="mt-4 font-display text-4xl">{t}</h2>
            <p className="mt-3 max-w-md text-ash">{d}</p>
          </Reveal>
        ))}
      </section>

      <section className="grid grid-cols-2 gap-1 md:grid-cols-4">
        {["red-crew-rocks", "pink-tracksuit-pool", "steezy-jersey-street", "grey-tracksuit-wall-sit"].map((f) => (
          <div key={f} className="relative aspect-[4/5]">
            <Image src={`/media/${f}.webp`} alt="" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
          </div>
        ))}
      </section>

      <section className="gutter flex flex-col items-center py-24 text-center">
        <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">
          Join the <em className="text-steez">crew.</em>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Link href="/shop" className="rounded-full bg-bone px-6 py-3.5 text-[12px] uppercase tracking-[0.14em] text-ink hover:bg-steez hover:text-bone">
            Shop the collection
          </Link>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="rounded-full border border-line px-6 py-3.5 text-[12px] uppercase tracking-[0.14em] hover:border-bone">
            Follow @{site.handle}
          </a>
        </div>
      </section>
    </>
  );
}
