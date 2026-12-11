import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";

import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { MotionProvider } from "@/components/layout/MotionProvider/MotionProvider";
import { SITE } from "@/content/site";

import "./globals.css";

/** The site's typeface, for headings, text and labels alike. Its italic carries the brand's *emphasis*. */
const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-hanken",
  display: "swap",
});

/** The logo's wordmark only, at its one weight, so it costs a single small file. */
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "300",
  variable: "--font-fraunces",
  display: "swap",
});

const DEFAULT_TITLE = `${SITE.name} | ${SITE.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: "/",
    title: DEFAULT_TITLE,
    description: SITE.description,
  },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: SITE.description },
  formatDetection: { email: false, telephone: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#4a1e2b",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${hankenGrotesk.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
