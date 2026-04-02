import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CustomCursor } from "@/components/custom-cursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Invicta Media — E-Commerce Agency & SaaS",
    template: "%s | Invicta Media",
  },
  description:
    "Invicta Media is an e-commerce agency and SaaS company specializing in Shopify store management, Google Ads optimization, and internal tooling for ROAS monitoring and product management.",
  metadataBase: new URL("https://invicta-media.co"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://invicta-media.co",
    siteName: "Invicta Media",
    title: "Invicta Media — E-Commerce Agency & SaaS",
    description:
      "E-commerce agency specializing in Shopify store management, Google Ads optimization, and internal tooling.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CustomCursor />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
