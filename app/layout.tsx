import type { Metadata } from "next";
import { Inter, Poppins, Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://peterourealestates.com"),
  title: {
    default: "Peter O.U Real Estates | Luxury Properties in Lagos & Owerri",
    template: "%s | Peter O.U Real Estates",
  },
  description:
    "Peter O.U Real Estates connects discerning buyers, tenants, and investors with verified luxury properties across Lagos and Owerri — Ikoyi, Victoria Island, Lekki, Banana Island, Owerri and beyond. Support Your Dream.",
  keywords: [
    "Lagos real estate",
    "Owerri real estate",
    "luxury properties Nigeria",
    "Ikoyi houses for sale",
    "Lekki apartments",
    "Banana Island property",
    "Peter O.U Real Estates",
  ],
  openGraph: {
    title: "Peter O.U Real Estates | Luxury Properties in Lagos & Owerri",
    description:
      "Verified luxury property listings across Lagos and Owerri. Support Your Dream.",
    type: "website",
    locale: "en_NG",
    siteName: "Peter O.U Real Estates",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${manrope.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
