import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { BagProvider } from "@/components/Bag";
import { Header } from "@/components/Header";
import { BagDrawer } from "@/components/BagDrawer";
import { Footer } from "@/components/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"
  ),
  title: { default: "O3 Steez — Always Stay Steezy", template: "%s · O3 Steez" },
  description: "O3 Steez streetwear: jerseys, sets, denim and wide-leg pants. Order by Instagram DM, with delivery across Nigeria.",
  openGraph: {
    title: "O3 Steez — Always Stay Steezy",
    description: "High-level steez, built for impact. Order by Instagram DM.",
    images: ["/media/steez-cover-trio.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#050505" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <body id="top" className="grain min-h-svh">
        <BagProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <BagDrawer />
        </BagProvider>
      </body>
    </html>
  );
}
