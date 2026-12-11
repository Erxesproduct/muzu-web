import type { Metadata } from "next";
import { Montserrat, Philosopher } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastBanner } from "@/components/ToastBanner";
import { MobileBottomNav } from "@/components/MobileBottomNav";

// Both Philosopher and Montserrat include cyrillic-ext (U+0460-052F) for full Mongolian Ө ө Ү ү glyph rendering
const philosopher = Philosopher({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Muzu Collection — Гоо Сайхны Технологи & Үс Хэлбэржүүлэгчийн Ателье",
    template: "%s · Muzu Collection",
  },
  description:
    "DREAME, ENZO Professional, WAJD Luxury, VGR, DSP, IPARAH өндөр хурдны үс хэлбэржүүлэгч, Pallamina үс арчилгаа ба улирлын загварын албан ёсны онлайн дэлгүүр.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${philosopher.variable} ${montserrat.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FDF9FA] pb-16 text-[#171115] md:pb-0">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <ToastBanner />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
