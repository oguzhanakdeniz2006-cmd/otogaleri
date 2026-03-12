import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/language";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "OTOGALERİ | Premium Automotive Gallery",
  description: "Curated selection of the world's most prestigious vehicles. Where exceptional craftsmanship meets unparalleled performance.",
  keywords: "luxury cars, premium vehicles, Mercedes-Benz, BMW, Porsche, Audi, premium dealership",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased`}
        style={{
          fontFamily: 'var(--font-montserrat), -apple-system, BlinkMacSystemFont, sans-serif'
        }}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
