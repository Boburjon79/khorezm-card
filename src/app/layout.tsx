import type { Metadata } from "next";
import "./globals.css";
import "./order-studio.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://boburjon79.github.io/khorezm-card"),
  title: { default: "Khorezm Card — metallda sizning uslubingiz", template: "%s — Khorezm Card" },
  description: "Xorazmda tayyorlangan shaxsiy metall karta. Dizaynni o‘zingiz tanlang va buyurtmani Telegram orqali kelishing.",
  icons: { icon: "/khorezm-card/favicon.svg" },
  openGraph: { type: "website", locale: "uz_UZ", siteName: "Khorezm Card", images: ["/preview.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uz"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
