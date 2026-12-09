import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { HERO_INTRO_SCRIPT } from "@/components/motion/hero-intro";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PageTransition } from "@/components/motion/page-transition";
import { RoutePreloader } from "@/components/motion/route-preloader";
import { SpotlightRoot } from "@/components/motion/spotlight-root";
import { Footer } from "@/components/site/footer";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/site/google-tag-manager";
import { Header, HeaderView } from "@/components/site/header";
import { CaseDrawerHost } from "@/components/work/case-drawer";
import { company, SITE_URL } from "@/content/company";
import { allPages } from "@/lib/routes";
import { jsonLd, organizationJsonLd } from "@/lib/seo";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin", "latin-ext"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"], display: "swap" });

const defaultTitle = `${company.name} · ${company.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: defaultTitle, template: `%s · ${company.name}` },
  description: company.description,
  applicationName: company.name,
  authors: [{ name: company.name, url: SITE_URL }],
  creator: company.name,
  publisher: company.name,
  keywords: [
    "software development",
    "custom software",
    "IT consulting",
    "cloud services",
    "cloud migration",
    "DevOps",
    "Ho Chi Minh City",
    "Vietnam",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: defaultTitle,
    description: company.description,
    url: "/",
    siteName: company.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: defaultTitle, description: company.description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#060a14",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script below may set data-hero-seen before React hydrates.
    <html
      lang="en"
      className={`dark ${geist.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-dvh">
        {/* Before the hero paints: skip its entrance if this visit has already seen it. */}
        <script dangerouslySetInnerHTML={{ __html: HERO_INTRO_SCRIPT }} />
        <GoogleTagManagerNoScript />
        {/* Scroll reveals start hidden in the server HTML; without JS, show everything. The hero's 3D
            drawing needs JS, so show its 2D SVG drawing instead. */}
        <noscript>
          <style>
            {"[style*=\"opacity:0\"]{opacity:1!important;transform:none!important}" +
              "[data-bp-plot=\"pending\"] *{animation:none!important}" +
              "[data-hero-plot]{display:inline!important}.hero-loading{display:none}"}
          </style>
        </noscript>
        <MotionProvider>
          <Suspense fallback={<HeaderView pathname="" />}>
            <Header />
          </Suspense>
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <Suspense fallback={null}>
            <CaseDrawerHost />
          </Suspense>
        </MotionProvider>
        <SpotlightRoot />
        <PageTransition />
        <RoutePreloader routes={allPages} />
        <GoogleTagManager />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationJsonLd)} />
      </body>
    </html>
  );
}
