import Image from "next/image";
import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="weave border-t border-line">
      <div className="gutter py-14">
        <div className="text-[13vw] leading-none text-bone md:text-[9vw]">
          <Logo />
        </div>
        <div className="mt-12 grid gap-8 text-sm md:grid-cols-3">
          <nav className="flex flex-col gap-2">
            <Link href="/" className="hover:text-steez">Home</Link>
            <Link href="/shop" className="hover:text-steez">Shop</Link>
            <Link href="/about" className="hover:text-steez">Our Story</Link>
            <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-steez">Instagram</a>
          </nav>
          <div className="flex flex-col gap-2 text-ash">
            <span>Delivery nationwide</span>
            <span>Order by DM @{site.handle}</span>
            <span className="font-display text-2xl italic text-bone">{site.tagline}</span>
          </div>
          <div className="flex flex-col justify-between gap-4 md:items-end">
            <a href="#top" className="hover:text-steez">Back to top ↑</a>
            <span className="text-ash">© {new Date().getFullYear()} O3 Steez. {site.location}.</span>
          </div>
        </div>
      </div>
      <a
        href="https://ojdzn.vercel.app/?ref=o3steez"
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-[0.4rem] border-t border-[rgba(236,228,214,.08)] bg-[#0e0d0c] px-4 pt-[0.9rem] pb-4 text-[13px] text-[rgba(236,228,214,.55)] hover:text-bone"
      >
        Built by
        <Image src="/ojdzn-logo.webp" alt="ojdzn" width={81} height={18} className="h-[18px] w-auto" />
      </a>
    </footer>
  );
}
