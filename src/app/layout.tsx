import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import localFont from 'next/font/local';
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const psFournier = localFont({
  src: '../../public/fonts/PSFournierTry-Regular-BF67468459e6579.otf',
  variable: '--font-brand-nav',
});

const psFournierGrand = localFont({
  src: '../../public/fonts/PSFournierTryGrand-Regular-BF6746845a2bd20.otf',
  variable: '--font-brand-logo',
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Casamia - Итальянская мебель Lux-класса",
  description: "Мультибрендовый салон итальянской мебели. В наличии и под заказ. Выгодные предложения.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${psFournier.variable} ${psFournierGrand.variable} ${cormorant.variable} ${manrope.variable}`}>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
