import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { DeferredAnalytics } from "@/components/deferred-analytics";
import { TikTokPixel } from "@/components/tiktok-pixel";
import { TIKTOK_PIXEL_ID } from "@/lib/tiktok-client";
import { ExecutingLoader } from "@/components/executing-loader";
import { PageTransition } from "@/components/page-transition";
import { FloatingConsultation } from "@/components/floating-consultation";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { SiteEffects } from "@/components/site-effects";
import { Footer, Header } from "@/components/site-shell";
import { JsonLd, buildOrganization, buildWebSite, buildPlace } from "@/lib/seo/jsonld";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://goexecution.com"),
  title: {
    default: "Go Execution | Global Digital Marketing Agency",
    template: "%s | Go Execution",
  },
  description:
    "Go Execution delivers web development, SEO, paid advertising, branding, content, and growth strategy for ambitious businesses.",
  applicationName: "Go Execution",
  alternates: { canonical: "/" },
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Go Execution",
    title: "Go Execution | Global Digital Marketing Agency",
    description:
      "Go Execution delivers web development, SEO, paid advertising, branding, content, and growth strategy for ambitious businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Go Execution | Global Digital Marketing Agency",
    description:
      "Go Execution delivers web development, SEO, paid advertising, branding, content, and growth strategy for ambitious businesses.",
  },
  verification: {
    google: "googlef9d6a777118f2fa7",
    other: {
      "ahrefs-site-verification": ["b1cbe76ec8870d21b1b5f29fc257102bdd1e8f4b191d52db05f0f0925455abe9"],
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d1b2a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          id="tiktok-pixel"
          dangerouslySetInnerHTML={{
            __html: `!function (w, d, t) {
w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
ttq.load('${TIKTOK_PIXEL_ID}');
ttq.page();
}(window, document, 'ttq');`,
          }}
        />
      </head>
      <body className="ge-loaded" suppressHydrationWarning>
        <DeferredAnalytics />
        <TikTokPixel />
        <ExecutingLoader />
        <a className="ge-skip-link" href="#primary">
          Skip to content
        </a>
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <FloatingWhatsApp />
        <FloatingConsultation />
                        <div className="ge-custom-cursor" aria-hidden="true" />
        <SiteEffects />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [buildOrganization(), buildWebSite(), buildPlace()] }} />
      </body>
    </html>
  );
}
