import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono, Yaldevi, Noto_Sans_Sinhala } from "next/font/google";
import { getDictionary } from "@/content";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
// Sinhala fonts are loaded now so the Sinhala version can switch over without layout changes.
const yaldevi = Yaldevi({ variable: "--font-yaldevi", subsets: ["sinhala"], weight: ["500", "700"] });
const notoSi = Noto_Sans_Sinhala({ variable: "--font-noto-si", subsets: ["sinhala"] });

const t = getDictionary("en");

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  openGraph: { title: t.meta.title, description: t.meta.description, type: "website", locale: "en_LK" },
};

export const viewport: Viewport = { themeColor: "#0b0c0f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={t.locale}
      className={`${manrope.variable} ${mono.variable} ${yaldevi.variable} ${notoSi.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
