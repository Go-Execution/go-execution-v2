import type { Metadata } from "next";
import content from "@/lib/wp-content.json";
import { FaqAccordion, PricingGrid } from "@/components/interactive-sections";
import { PageHero } from "@/components/page-hero";
import { pricingFaqs } from "@/lib/page-qna";
import { JsonLd, buildWebPage, buildBreadcrumbList, buildFAQPage, buildOrganization, buildWebSite } from "@/lib/seo/jsonld";

export const metadata: Metadata = {
  title: { absolute: "Web Design, Next.js & Enterprise SEO Pricing | Go Execution" },
  description:
    "Compare transparent Go Execution pricing for custom Next.js websites, enterprise SEO packages ($999–$3,499/mo), and social media retainers. 100% ownership.",
  alternates: { canonical: "/pricing/" },
  openGraph: {
    type: "website",
    siteName: "Go Execution",
    title: "Web Design, Next.js & Enterprise SEO Pricing | Go Execution",
    description:
      "Compare transparent Go Execution pricing for custom Next.js websites, enterprise SEO packages ($999–$3,499/mo), and social media retainers. 100% ownership.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    url: "/pricing/",
  },
};

export default function Pricing() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganization(),
      buildWebSite(),
      buildWebPage({ path: "/pricing/", title: "Web Design, Next.js & Enterprise SEO Pricing | Go Execution" }),
      buildBreadcrumbList([
        { name: "Home", url: "/" },
        { name: "Pricing", url: "/pricing/" },
      ]),
      buildFAQPage({ path: "/pricing/" }, pricingFaqs),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <main id="primary" className="site-main">
        <PageHero
          eyebrow="Packages"
          title="Flexible Pricing Plans"
          copy="We deliver high-end execution with structured, transparent pricing. Custom scopes are available upon request."
        />
        <section className="ge-section ge-pricing-page">
          <div className="ge-container">
            <PricingGrid groups={content.pricing} />
          </div>
        </section>

        <section className="ge-section ge-faq" aria-labelledby="pricing-qna-title">
          <div className="ge-container">
            <div className="ge-section-heading ge-reveal" style={{ marginBottom: 44 }}>
              <p className="ge-eyebrow">Pricing &amp; Engagement Q&amp;A</p>
              <h2 id="pricing-qna-title">Frequently Asked Pricing Questions</h2>
            </div>
            <div className="ge-reveal">
              <FaqAccordion items={pricingFaqs} idPrefix="pricing-faq" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
