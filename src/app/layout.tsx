import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import TextFx from "@/components/TextFx";
import Header from "@/components/Header";
import T from "@/components/T";
import ContactDialog from "@/components/ContactDialog";
import { me, siteUrl } from "@/config/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], style: ["normal"], variable: "--font-instrument", display: "swap" });

const title = `${me.name} | ${me.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: "Fast, good-looking websites, online booking and stores for clinics, law firms, shops and small brands. Portfolio of Leonardo Borges.",
  alternates: { canonical: "/" },
  openGraph: { title, description: "Websites built to turn visitors into customers.", type: "website", url: "/", siteName: me.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#eef0f2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SmoothScroll />
        <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"><T en="Skip to work" pt="Ir para os projetos" /></a>
        <Header />
        {children}
        <ContactDialog />
        <TextFx variant="blade" />
      </body>
    </html>
  );
}
