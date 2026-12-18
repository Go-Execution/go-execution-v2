import { site } from "./site";

type JsonLdProps = { data: Record<string, unknown> };

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data, null, 0).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function buildOrganization() {
  return {
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.alternateName,
    url: `${site.url}/`,
    image: `${site.url}/assets/images/logo-dark.png`,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/assets/images/logo-dark.png`,
      width: 1600,
      height: 369,
    },
    email: site.email,
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.addressLocality,
      addressRegion: site.address.addressRegion,
      postalCode: site.address.postalCode,
      addressCountry: site.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: site.openingHoursSpecification.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.dayOfWeek,
      opens: spec.opens,
      closes: spec.closes,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      contactType: "customer service",
      areaServed: "US",
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    sameAs: site.sameAs,
    location: { "@id": `${site.url}/#place` },
    priceRange: "$$",
    knowsAbout: [
      "Custom Web Development",
      "Next.js React Engineering",
      "Search Engine Optimization (SEO)",
      "Technical SEO Audits",
      "Generative Engine Optimization (GEO)",
      "Digital Marketing & Paid Media",
      "PPC Advertising",
      "Brand Identity Design",
      "Video Animation",
      "Mobile App Development",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Go Execution Digital Growth Practice",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Web Development Services",
            url: `${site.url}/services/web-development/`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Search Engine Optimization (SEO) Services",
            url: `${site.url}/services/seo/`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Marketing & Performance Media",
            url: `${site.url}/services/digital-marketing/`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Brand Identity & Graphic Design",
            url: `${site.url}/services/design-branding/`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Video Animation & Motion Graphics",
            url: `${site.url}/services/video/`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Mobile App Development",
            url: `${site.url}/services/mobile-app-development/`,
          },
        },
      ],
    },
  };
}

export function buildPlace() {
  return {
    "@type": "Place",
    "@id": `${site.url}/#place`,
    name: site.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.addressLocality,
      addressRegion: site.address.addressRegion,
      postalCode: site.address.postalCode,
      addressCountry: site.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
  };
}

export function buildWebSite() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    alternateName: site.alternateName,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
}

export function buildWebPage(opts: { path: string; title: string }) {
  return {
    "@type": "WebPage",
    "@id": `${site.url}${opts.path}#webpage`,
    url: `${site.url}${opts.path}`,
    name: opts.title,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
}

export function buildBreadcrumbList(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${site.url}${items[items.length - 1]?.url || "/"}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "WebPage",
        "@id": `${site.url}${item.url}`,
        name: item.name,
      },
    })),
  };
}

export function buildService(opts: { path: string; name: string; description: string; serviceType?: string }) {
  return {
    "@type": "Service",
    "@id": `${site.url}${opts.path}#service`,
    name: opts.name,
    description: opts.description,
    provider: { "@id": `${site.url}/#organization` },
    serviceType: opts.serviceType || opts.name,
    areaServed: {
      "@type": "Country",
      name: "US"
    },
  };
}

export function buildArticle(opts: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  authorName?: string;
  authorRole?: string;
  authorUrl?: string;
  reviewerName?: string;
  reviewerRole?: string;
}) {
  const isOrgAuthor = !opts.authorName || /\b(team|editorial|board|go execution)\b/i.test(opts.authorName);
  const author = isOrgAuthor
    ? { "@type": "Organization", "@id": `${site.url}/#organization` }
    : {
        "@type": "Person",
        name: opts.authorName,
        url: opts.authorUrl || `${site.url}/about/`,
        jobTitle: opts.authorRole || "Technical SEO & Web Strategist",
        worksFor: { "@id": `${site.url}/#organization` },
      };

  const article: Record<string, unknown> = {
    "@type": "Article",
    "@id": `${site.url}${opts.path}#article`,
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    mainEntityOfPage: { "@id": `${site.url}${opts.path}#webpage` },
    author: author,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };

  if (opts.reviewerName) {
    const isOrgReviewer = /\b(team|editorial|board|go execution)\b/i.test(opts.reviewerName);
    article.reviewedBy = isOrgReviewer
      ? { "@type": "Organization", "@id": `${site.url}/#organization` }
      : {
          "@type": "Person",
          name: opts.reviewerName,
          ...(opts.reviewerRole ? { jobTitle: opts.reviewerRole } : {}),
          worksFor: { "@id": `${site.url}/#organization` },
        };
  }

  if (opts.image) {
    article.image = {
      "@type": "ImageObject",
      url: opts.image.startsWith("http") ? opts.image : `${site.url}${opts.image}`,
      width: opts.imageWidth ?? 1200,
      height: opts.imageHeight ?? 630,
    };
  }

  return article;
}

export function buildCollectionPage(opts: { path: string; title: string }) {
  return {
    "@type": "CollectionPage",
    "@id": `${site.url}${opts.path}#collectionpage`,
    url: `${site.url}${opts.path}`,
    name: opts.title,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
}

export function buildContactPage(opts: { path: string; title: string }) {
  return {
    "@type": "ContactPage",
    "@id": `${site.url}${opts.path}#contactpage`,
    url: `${site.url}${opts.path}`,
    name: opts.title,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
}

export function buildAboutPage(opts: { path: string; title: string }) {
  return {
    "@type": "AboutPage",
    "@id": `${site.url}${opts.path}#aboutpage`,
    url: `${site.url}${opts.path}`,
    name: opts.title,
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    inLanguage: "en-US",
  };
}

export function buildFAQPage(opts: { path: string }, faqs: readonly { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${site.url}${opts.path}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
