import type { Metadata } from "next";
import { Homepage, homepageFaqs } from "@/components/homepage";
import { JsonLd, buildOrganization, buildWebSite, buildWebPage, buildFAQPage } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  title: {
    absolute: "Go Execution | Custom Web Development, Next.js & SEO Agency",
  },
  description:
    "Dallas-based digital growth agency specializing in custom Next.js web development, enterprise technical SEO, paid ads, branding, and 2D/3D video.",
  alternates: {
    canonical: "/",
  },
  openGraph: { type: "website", siteName: "Go Execution", images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    url: "/",
    title: "Go Execution | Custom Web Development, Next.js & SEO Agency",
    description:
      "Dallas-based digital growth agency specializing in custom Next.js web development, enterprise technical SEO, paid ads, branding, and 2D/3D video.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Home() {
  const homeGraph = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganization(),
      buildWebSite(),
      buildWebPage({
        path: "/",
        title: "Go Execution | Custom Web Development, Next.js & SEO Agency",
      }),
      buildFAQPage({ path: "/" }, [...homepageFaqs]),
    ],
  };

  return (
    <>
      <JsonLd data={homeGraph} />
      <Homepage />
    </>
  );
}
