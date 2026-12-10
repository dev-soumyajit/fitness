import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransitionProvider } from "@/components/layout/PageTransition";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/animations/Cursor";
import { MobileBookingBar } from "@/components/booking/MobileBookingBar";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Personal Training with Rugi Turay`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} | Personal Training with Rugi Turay`,
    description: site.description,
    type: "website",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  // Lets the sticky mobile booking bar respect the home-indicator safe area.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available before first paint so entrance animations
            can hide their elements without a flash (see globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:font-display focus:text-xs focus:font-semibold focus:tracking-[0.14em] focus:text-brand-ink focus:uppercase"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <PageTransitionProvider>
            <BookingProvider>
              <ScrollProgress />
              <Navbar />
              <main id="main">{children}</main>
              <Footer />
              <MobileBookingBar />
              <Cursor />
            </BookingProvider>
          </PageTransitionProvider>
        </SmoothScroll>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
