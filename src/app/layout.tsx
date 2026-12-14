import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Italianno } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";
import { StoreShell } from "@/components/layout/store-shell";
import Footer from "@/components/layout/footer";
import { getSiteSettings } from "@/lib/repositories/site-repository";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
});

const italianno = Italianno({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italianno",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://valayalaura.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Valayal Aura | Glass Bangles",
    template: "%s | Valayal Aura",
  },
  description: "Valayal Aura — glass bangles where tradition meets trend. Add colour to your style and shine every day.",
  keywords: ["glass bangles", "Valayal Aura", "traditional bangles", "bridal bangles", "festive bangles"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Valayal Aura",
    title: "Valayal Aura | Glass Bangles",
    description: "Glass bangles where tradition meets trend. Add colour to your style and shine every day.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valayal Aura | Glass Bangles",
    description: "Glass bangles where tradition meets trend. Add colour to your style and shine every day.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${cormorant.variable} ${dmSans.variable} ${italianno.variable} font-body antialiased bg-cream text-brown`}>
        <CartProvider>
          <StoreShell
            footer={<Footer />}
            whatsappNumber={settings.whatsappNumber}
            brandName={settings.brandName}
          >
            {children}
          </StoreShell>
        </CartProvider>
      </body>
    </html>
  );
}
