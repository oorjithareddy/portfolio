import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/silkscreen/latin-400.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import TransitionProvider from "@/components/transition/TransitionProvider";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} — Engineer`, template: `%s — ${profile.name}` },
  description:
    "Portfolio of Oorjitha Bhimavarapu: software, full-stack, data, AI and embedded engineering projects, research and resumes.",
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: { type: "website", siteName: profile.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f5eedf",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/fraunces-latin-opsz.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="graph">
        <TransitionProvider>
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
