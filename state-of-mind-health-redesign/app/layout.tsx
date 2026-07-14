import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { OrganizationJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Psychiatric Care in Suffern, NY | State of Mind Health",
    template: "%s | State of Mind Health",
  },
  description:
    "Thoughtful psychiatric evaluation and medication management in Suffern, NY for ages 7 and up, with telehealth for patients located in New York.",
  openGraph: {
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/ocean-horizon.webp", width: 1200, height: 630, alt: "State of Mind Health" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <OrganizationJsonLd />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
