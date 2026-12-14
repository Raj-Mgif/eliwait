import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { business, ui } from "@/content/site";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Pages set their own title, description, canonical and share tags (lib/seo.ts); this covers the 404 page.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: business.name, template: `%s | ${business.name}` },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${poppins.variable} antialiased`}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {ui.skipLink}
        </a>
        <Header />
        <main id="main">{children}</main>
        <CtaBand />
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
