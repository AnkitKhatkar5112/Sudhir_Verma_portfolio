import type { Metadata, Viewport } from "next";
import {
  Caveat,
  IBM_Plex_Mono,
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
  Poppins,
} from "next/font/google";
import { ThemeProvider } from "next-themes";
import { LocaleProvider } from "@/context/LocaleContext";
import { OverlayProvider } from "@/context/OverlayContext";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { Preloader } from "@/components/layout/Preloader";
import { FloatingPillNav } from "@/components/layout/FloatingPillNav";
import { Footer } from "@/components/layout/Footer";
import { ToastHost } from "@/components/ui/ToastHost";
import { OverlayHost } from "@/components/interactive/OverlayHost";
import { getPortfolioJsonLd, getSiteUrl } from "@/lib/schema";
import { safeJsonLd } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-sans-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sudhir Verma — ISOMAX Group & SIP Foundation",
    template: "%s | Sudhir Verma",
  },
  description:
    "Sudhir Verma — Founder & CEO of ISOMAX Group (Nuclear Medicine & Masterbatches), Founder of SIP Foundation, Biomedical Engineer & AERB-certified RSO in India.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Sudhir Verma", url: siteUrl }],
  creator: "Sudhir Verma",
  publisher: "Sudhir Verma",
  category: "Executive Portfolio",
  keywords: [
    "Sudhir Verma",
    "Sudhir Verma ISOMAX",
    "Sudhir Verma SIP Foundation",
    "ISOMAX",
    "Isotope Imaging Pvt Ltd",
    "ISOMAX Masterbatches",
    "SIP Foundation",
    "Science of Inner Peace",
    "Nuclear Medicine India",
    "AERB Certified RSO",
    "PET/CT SPECT/CT India",
    "PICORAD Calibration Sources",
    "Non-Woven Masterbatches Bhiwadi",
  ],
  icons: {
    icon: "/icon.svg",
    apple: "/assets/apple-icon.png",
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    url: siteUrl,
    siteName: "Sudhir Verma",
    title: "Sudhir Verma — ISOMAX Group & SIP Foundation",
    description:
      "Clinical precision in nuclear medicine, disciplined polymer manufacturing, and quiet humanitarian work from India to Europe.",
    images: [
      {
        url: "/assets/og-sudhir-verma.png",
        width: 1200,
        height: 630,
        alt: "Sudhir Verma — Founder & CEO, ISOMAX Group & SIP Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sudhir Verma — ISOMAX Group & SIP Foundation",
    description:
      "Founder & CEO, ISOMAX Group | Founder, SIP Foundation | Biomedical Engineer & AERB-Certified RSO.",
    images: ["/assets/og-sudhir-verma.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#F4F4F4" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getPortfolioJsonLd();
  const fontVariables = [
    poppins.variable,
    ibmPlexMono.variable,
    caveat.variable,
    notoSansDevanagari.variable,
    notoSerifDevanagari.variable,
  ].join(" ");

  return (
    <html
      lang="en"
      data-lang="en"
      suppressHydrationWarning
      className={fontVariables}
    >
      <body className="min-h-screen overflow-x-clip bg-[#000000] font-sans text-[#F4F4F4] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <LocaleProvider>
            <OverlayProvider>
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[140] focus:rounded-full focus:bg-[#FFFFFF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.1em] focus:text-[#000000]"
              >
                Skip to main content
              </a>
              <SmoothScrollProvider>
                <Preloader />
                <FloatingPillNav />
                <div id="page-reveal-shell">
                  <div id="main-content" tabIndex={-1} className="outline-none">
                    {children}
                  </div>
                  <Footer />
                </div>
              </SmoothScrollProvider>
              <OverlayHost />
              <ToastHost />
            </OverlayProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
