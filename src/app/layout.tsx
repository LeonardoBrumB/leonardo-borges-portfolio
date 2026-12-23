import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import TextFx from "@/components/TextFx";
import Header from "@/components/Header";
import { me } from "@/config/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  title: `${me.name} | Web designer and developer`,
  description: "Fast, good-looking websites, online booking and stores for clinics, law firms, shops and small brands. Portfolio of Leonardo Borges.",
  openGraph: { title: `${me.name} | Web designer and developer`, description: "Websites that make people book, buy and trust.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SmoothScroll />
          <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to work</a>
          <Header />
          <main>{children}</main>
          <TextFx variant="mask" />
      </body>
    </html>
  );
}
