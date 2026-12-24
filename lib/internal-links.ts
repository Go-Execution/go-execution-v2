import type { BlogPost } from "@/lib/blog-posts";

export type PillarServiceLink = {
  eyebrow: string;
  title: string;
  summary: string;
  href: string;
  ctaLabel: string;
};

const blogPillarOverrides: Record<string, PillarServiceLink[]> = {
  "sanity-vs-payload-cms-enterprise-nextjs-2027": [
    {
      eyebrow: "Bespoke Architecture",
      title: "Custom Web Development",
      summary: "100% client-owned Next.js, Sanity, and Payload CMS platforms architected directly by senior Dallas engineers.",
      href: "/services/web-development/custom-web-development/",
      ctaLabel: "Explore custom web builds",
    },
    {
      eyebrow: "Modern React Stack",
      title: "Next.js Development",
      summary: "Server Components, Local API integration, on-demand tag revalidation, and edge caching for sub-second speed.",
      href: "/services/web-development/nextjs-development/",
      ctaLabel: "See Next.js development",
    },
    {
      eyebrow: "Technical Crawl Health",
      title: "Technical SEO Engineering",
      summary: "Schema validation, automated sitemaps, CMS redirect collections, and zero-drop headless migrations.",
      href: "/services/seo/technical-seo/",
      ctaLabel: "Inspect technical SEO",
    },
  ],
  "tailwind-css-v4-enterprise-design-systems-2027": [
    {
      eyebrow: "Sub-Second Core Web Vitals",
      title: "Website Performance Optimization",
      summary: "Zero-runtime CSS architecture, bundle pruning, and mobile LCP/INP engineering that pass CrUX thresholds.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Audit website speed",
    },
    {
      eyebrow: "Enterprise Frontend",
      title: "Custom Web Development",
      summary: "Maintainable, accessible design systems and full-stack Next.js platforms built for rapid team iteration.",
      href: "/services/web-development/custom-web-development/",
      ctaLabel: "Explore web engineering",
    },
    {
      eyebrow: "Modern React UI",
      title: "Next.js Web Platforms",
      summary: "Pure React Server Components paired with CSS-first @theme design tokens and inline critical CSS.",
      href: "/services/web-development/nextjs-development/",
      ctaLabel: "View Next.js engineering",
    },
  ],
  "high-converting-b2b-landing-page-architecture-2027": [
    {
      eyebrow: "Conversion Engineering",
      title: "Landing Page Development",
      summary: "Sub-second, message-matched B2B landing pages starting at $499 with built-in server-side CRM attribution.",
      href: "/services/web-development/landing-page-development/",
      ctaLabel: "Explore landing pages",
    },
    {
      eyebrow: "Pipeline Velocity",
      title: "Conversion Rate Optimization",
      summary: "100-point conversion readiness diagnostics, funnel friction removal, and SQL-measured experimentation.",
      href: "/services/digital-marketing/conversion-optimisation/",
      ctaLabel: "Review CRO services",
    },
    {
      eyebrow: "Speed Benchmarks",
      title: "Website Performance Optimization",
      summary: "Eliminate render-blocking assets and mobile layout shifts so paid clicks convert before bouncing.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Check speed services",
    },
  ],
  "b2b-conversion-rate-optimization-account-funnels-2027": [
    {
      eyebrow: "Pipeline-First CRO",
      title: "Conversion Rate Optimization",
      summary: "Account-level funnel audits, objection-clearing UX, and CRM-verified conversion lifts for B2B growth teams.",
      href: "/services/digital-marketing/conversion-optimisation/",
      ctaLabel: "Explore B2B CRO",
    },
    {
      eyebrow: "Full-Funnel Acquisition",
      title: "Digital Marketing Strategy",
      summary: "Coordinated paid media, lifecycle conversion architecture, and measurable revenue attribution under one roof.",
      href: "/services/digital-marketing/",
      ctaLabel: "View digital marketing",
    },
    {
      eyebrow: "High-Intent Destinations",
      title: "Landing Page Development",
      summary: "Dedicated campaign landing pages engineered to match ad hooks, clarify pricing, and accelerate booked calls.",
      href: "/services/web-development/landing-page-development/",
      ctaLabel: "See landing page builds",
    },
  ],
  "first-party-data-b2b-email-multi-touch-attribution-2027": [
    {
      eyebrow: "Connected Growth Stack",
      title: "Digital Marketing Services",
      summary: "First-party attribution, lifecycle nurture workflows, and omnichannel demand capture tied to closed revenue.",
      href: "/services/digital-marketing/",
      ctaLabel: "Explore digital marketing",
    },
    {
      eyebrow: "Server-Side Paid Signals",
      title: "Paid Advertising Management",
      summary: "Google Ads OCI, Meta CAPI, and TikTok Events API wired straight to qualified CRM pipeline milestones.",
      href: "/services/digital-marketing/paid-advertising/",
      ctaLabel: "Review paid advertising",
    },
    {
      eyebrow: "Lifecycle Authority",
      title: "Content Marketing Strategy",
      summary: "High-utility editorial guides and behavioral nurture assets that keep long-cycle B2B accounts engaged.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "See content marketing",
    },
  ],
  "google-ai-mode-seo-playbook-2027": [
    {
      eyebrow: "AI Search & Enterprise SEO",
      title: "Enterprise SEO Services",
      summary: "Structured authority clusters, Search Console AI tracking, and revenue-backed organic campaigns built for 2027 search.",
      href: "/services/seo/",
      ctaLabel: "Explore enterprise SEO",
    },
    {
      eyebrow: "Crawler & Schema Architecture",
      title: "Technical SEO Engineering",
      summary: "SSR HTML parity, connected Schema.org graphs, crawler governance, and sub-second Core Web Vitals.",
      href: "/services/seo/technical-seo/",
      ctaLabel: "Review technical SEO",
    },
    {
      eyebrow: "Citation-Ready Content",
      title: "SEO Content Marketing",
      summary: "Original data guides, comparison matrices, and answer-first editorial hubs engineered for AI citations.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "See content programs",
    },
  ],
  "nextjs-16-use-cache-ppr-enterprise-seo": [
    {
      eyebrow: "Next.js 16 Engineering",
      title: "Next.js Development",
      summary: "App Router, explicit use cache directives, Cache Components (PPR), and proxy.ts edge architecture shipped by senior engineers.",
      href: "/services/web-development/nextjs-development/",
      ctaLabel: "Explore Next.js development",
    },
    {
      eyebrow: "Sub-Second Core Web Vitals",
      title: "Website Performance Optimization",
      summary: "Client-bundle pruning, React Compiler tuning, and mobile LCP/INP remediation for enterprise React platforms.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Audit speed services",
    },
    {
      eyebrow: "Crawl & Rendering Health",
      title: "Technical SEO Audits",
      summary: "View-source SSR validation, zero-hop redirect hygiene, canonical parity, and automated XML sitemap systems.",
      href: "/services/seo/technical-seo/",
      ctaLabel: "Inspect technical SEO",
    },
  ],
  "ecommerce-seo-catalog-architecture-2027": [
    {
      eyebrow: "Catalog Organic Scale",
      title: "E-Commerce SEO Services",
      summary: "Faceted navigation indexation control, ProductGroup schema, and commercial collection SEO for high-SKU catalogs.",
      href: "/services/seo/ecommerce-seo/",
      ctaLabel: "Explore e-commerce SEO",
    },
    {
      eyebrow: "High-Speed Storefronts",
      title: "E-Commerce Development",
      summary: "Fast Shopify Plus, BigCommerce, and decoupled Next.js storefronts built around checkout conversion and clean URLs.",
      href: "/services/web-development/ecommerce-development/",
      ctaLabel: "View storefront builds",
    },
    {
      eyebrow: "Mobile Conversion Speed",
      title: "Website Performance Engineering",
      summary: "Eliminate third-party app bloat and sluggish mobile INP scores across product and collection pages.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Check speed optimization",
    },
  ],
  "meta-ads-andromeda-creative-targeting-capi-2027": [
    {
      eyebrow: "Accountable Paid Social",
      title: "Paid Advertising Management",
      summary: "Advantage+ Meta, TikTok, and Google Search campaigns backed by server-side CAPI deduplication and CRM revenue sync.",
      href: "/services/digital-marketing/paid-advertising/",
      ctaLabel: "Explore paid advertising",
    },
    {
      eyebrow: "Pipeline Conversion Rate",
      title: "Conversion Rate Optimization",
      summary: "Structured funnel testing, lead-qualification UX, and attribution engineering that turn paid clicks into SQLs.",
      href: "/services/digital-marketing/conversion-optimisation/",
      ctaLabel: "Review CRO services",
    },
    {
      eyebrow: "Message-Matched Funnels",
      title: "Landing Page Development",
      summary: "Sub-second campaign landing pages built specifically to mirror paid creative hooks and lower blended CPA.",
      href: "/services/web-development/landing-page-development/",
      ctaLabel: "See landing page builds",
    },
  ],
  "social-search-optimization-b2b-short-form-video-2027": [
    {
      eyebrow: "Multi-Platform Growth",
      title: "Social Media Marketing",
      summary: "End-to-end monthly posts, short-form reels, Social SEO captions, and analytics across 2 to 5+ platforms ($999–$2,499/mo).",
      href: "/services/digital-marketing/social-media-marketing/",
      ctaLabel: "View social media packages",
    },
    {
      eyebrow: "Kinetic Visual Proof",
      title: "Video Animation & Motion",
      summary: "2D/3D product motion graphics, UI callouts, and high-retention explainers built for vertical social feeds.",
      href: "/services/video/video-animation/",
      ctaLabel: "Explore video animation",
    },
    {
      eyebrow: "Single-Source Repurposing",
      title: "Content Marketing Strategy",
      summary: "Turn flagship technical guides into serialized video scripts, carousels, and executive LinkedIn demand engines.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "See content marketing",
    },
  ],
  "best-enterprise-seo-agencies-comparison": [
    {
      eyebrow: "Enterprise Search Pillar",
      title: "Enterprise SEO Services",
      summary: "Full-stack technical SEO, topical authority clusters, and pipeline attribution engineered for competitive national and global SERPs.",
      href: "/services/seo/",
      ctaLabel: "Explore enterprise SEO services",
    },
    {
      eyebrow: "Technical Architecture",
      title: "Technical SEO Engineering",
      summary: "Crawl-budget optimization, Next.js SSR rendering audits, structured data graphs, and Core Web Vitals remediation.",
      href: "/services/seo/technical-seo/",
      ctaLabel: "Review technical SEO capabilities",
    },
    {
      eyebrow: "Editorial Authority",
      title: "SEO Content Marketing",
      summary: "Revenue-focused bottom-of-funnel comparison hubs, programmatic templates, and authoritative guides that capture high-intent demand.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "See content marketing programs",
    },
  ],
  "top-nextjs-development-agencies-ecommerce": [
    {
      eyebrow: "Flagship Engineering",
      title: "Next.js Development",
      summary: "App Router, React Server Components, and edge-cached storefront architectures built for sub-second speed and organic dominance.",
      href: "/services/web-development/nextjs-development/",
      ctaLabel: "View Next.js engineering",
    },
    {
      eyebrow: "Storefront Search Growth",
      title: "E-Commerce SEO Services",
      summary: "Collection-page SEO, faceted navigation canonicals, Product/Offer JSON-LD, and scalable catalog architecture.",
      href: "/services/seo/ecommerce-seo/",
      ctaLabel: "Explore e-commerce SEO",
    },
    {
      eyebrow: "Speed & INP Engineering",
      title: "Website Performance Optimization",
      summary: "Core Web Vitals tuning across LCP, INP, and CLS to lift storefront conversion rates and organic rankings.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Inspect Core Web Vitals services",
    },
  ],
  "best-b2b-seo-agencies-reddit-reviews": [
    {
      eyebrow: "B2B Organic Pipeline",
      title: "Search Engine Optimization",
      summary: "Accountable, transparent monthly SEO programs built to generate qualified enterprise demos rather than vanity traffic.",
      href: "/services/seo/",
      ctaLabel: "Compare SEO engagement tiers",
    },
    {
      eyebrow: "High-Intent Demand",
      title: "B2B Content Marketing",
      summary: "Category-defining comparison pages, technical playbooks, and editorial clusters tailored to B2B buying committees.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "Explore B2B content strategy",
    },
    {
      eyebrow: "Conversion Engineering",
      title: "Conversion Rate Optimization",
      summary: "Turn existing high-intent search visitors into booked pipeline calls through structured funnel testing and landing-page UX.",
      href: "/services/digital-marketing/conversion-optimisation/",
      ctaLabel: "View CRO engineering",
    },
  ],
  "top-web-development-agencies-reddit-consensus": [
    {
      eyebrow: "Bespoke Engineering",
      title: "Custom Web Development",
      summary: "Zero-bloat, 100% client-owned web platforms architected directly by senior engineers in Dallas, Texas.",
      href: "/services/web-development/custom-web-development/",
      ctaLabel: "Explore custom web engineering",
    },
    {
      eyebrow: "Modern React Stack",
      title: "Next.js Web Platforms",
      summary: "Server-rendered Next.js applications combining instant edge performance with built-in technical SEO hygiene.",
      href: "/services/web-development/nextjs-development/",
      ctaLabel: "See Next.js development",
    },
    {
      eyebrow: "Speed Benchmarks",
      title: "Website Performance & CWV",
      summary: "Eliminate render-blocking bundles, oversized assets, and sluggish INP scores across existing corporate builds.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Audit website speed services",
    },
  ],
  "why-reddit-hates-headless-shopify": [
    {
      eyebrow: "Revenue-First Storefronts",
      title: "E-Commerce Development",
      summary: "Pragmatic Shopify Plus, BigCommerce, and decoupled Next.js storefronts scoped strictly around ROI and team maintainability.",
      href: "/services/web-development/ecommerce-development/",
      ctaLabel: "Review e-commerce builds",
    },
    {
      eyebrow: "Catalog Organic Visibility",
      title: "E-Commerce SEO",
      summary: "Fix crawl waste, duplicate variant URLs, and thin category pages so product collections win Page-1 commercial terms.",
      href: "/services/seo/ecommerce-seo/",
      ctaLabel: "Explore e-commerce SEO",
    },
    {
      eyebrow: "Sub-Second Speed",
      title: "Website Performance",
      summary: "Achieve sub-second storefront responsiveness without unnecessary architectural overhead or fragile middleware.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Check performance optimization",
    },
  ],
  "nextjs-replacing-headless-shopify-enterprise-ecommerce": [
    {
      eyebrow: "Headless Commerce",
      title: "Next.js Storefront Engineering",
      summary: "Enterprise Next.js e-commerce builds integrating Shopify, BigCommerce, and headless CMS workflows seamlessly.",
      href: "/services/web-development/nextjs-development/",
      ctaLabel: "Explore Next.js commerce",
    },
    {
      eyebrow: "Organic Catalog Scale",
      title: "E-Commerce SEO Services",
      summary: "Structured product graphs, collection intent targeting, and high-authority link acquisition for DTC and B2B catalogs.",
      href: "/services/seo/ecommerce-seo/",
      ctaLabel: "See e-commerce SEO deliverables",
    },
    {
      eyebrow: "Storefront Architecture",
      title: "E-Commerce Web Development",
      summary: "Custom checkout flows, ERP inventory sync, and mobile-first conversion engineering for high-SKU brands.",
      href: "/services/web-development/ecommerce-development/",
      ctaLabel: "Inspect e-commerce development",
    },
  ],
  "b2b-saas-seo-strategy": [
    {
      eyebrow: "Search Architecture",
      title: "Technical SEO Services",
      summary: "Clean JavaScript rendering, programmatic landing templates, and internal link equity architecture for SaaS sites.",
      href: "/services/seo/technical-seo/",
      ctaLabel: "View technical SEO scope",
    },
    {
      eyebrow: "Pipeline Content",
      title: "Content Marketing Strategy",
      summary: "Product-led articles, competitor alternative pages, and high-converting BOFU guides that drive demos and signups.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "Explore SaaS content marketing",
    },
    {
      eyebrow: "Demand Capture",
      title: "Conversion Optimization",
      summary: "A/B-tested demo flows, transparent pricing UX, and high-intent landing funnels built to lower blended CAC.",
      href: "/services/digital-marketing/conversion-optimisation/",
      ctaLabel: "Review CRO programs",
    },
  ],
  "how-to-redesign-a-website-without-losing-seo": [
    {
      eyebrow: "Zero-Drop Launches",
      title: "Website Redesign Services",
      summary: "Full URL-to-URL 301 redirect matrices, staging crawl verification, and modern UX upgrades with zero ranking loss.",
      href: "/services/web-development/website-redesign/",
      ctaLabel: "Explore SEO-safe redesigns",
    },
    {
      eyebrow: "Migration QA",
      title: "Technical SEO Audits",
      summary: "Pre-launch and post-launch canonical, sitemap, schema, and log-file verification to protect organic revenue.",
      href: "/services/seo/technical-seo/",
      ctaLabel: "See technical SEO migrations",
    },
    {
      eyebrow: "Post-Launch Speed",
      title: "Website Performance Engineering",
      summary: "Ensure your redesigned platform launches with green Core Web Vitals across mobile and desktop from day one.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Review performance engineering",
    },
  ],
  "google-ads-ai-max-guide": [
    {
      eyebrow: "Accountable Paid Media",
      title: "Paid Advertising Management",
      summary: "Google Search, AI Max guardrails, Shopping, and Meta campaigns wired to first-party offline CRM conversion imports.",
      href: "/services/digital-marketing/paid-advertising/",
      ctaLabel: "Explore paid media services",
    },
    {
      eyebrow: "Multi-Channel Demand",
      title: "Social Media Marketing",
      summary: "Short-form reels, creative production, and multi-platform organic growth systems across Instagram, TikTok, and LinkedIn.",
      href: "/services/digital-marketing/social-media-marketing/",
      ctaLabel: "View social media packages",
    },
    {
      eyebrow: "Ad-to-Lead Efficiency",
      title: "Landing Page Development",
      summary: "Sub-second, message-matched campaign landing pages engineered specifically to lift paid search conversion rates.",
      href: "/services/web-development/landing-page-development/",
      ctaLabel: "See landing page builds",
    },
  ],
  "iphone-duo-and-2026-tech-trends-digital-strategy": [
    {
      eyebrow: "Adaptive Mobile UX",
      title: "Custom Mobile App Development",
      summary: "Responsive cross-platform and native mobile experiences engineered for next-generation foldable and dual-screen devices.",
      href: "/services/mobile-app-development/custom-mobile-app-development/",
      ctaLabel: "Explore mobile app engineering",
    },
    {
      eyebrow: "Social & Short-Form Reach",
      title: "Social Media Marketing",
      summary: "High-frequency short-form video, reels, and multi-platform brand growth tailored for mobile-first buyer attention.",
      href: "/services/digital-marketing/social-media-marketing/",
      ctaLabel: "Review social media growth",
    },
    {
      eyebrow: "Mobile Speed & CWV",
      title: "Website Performance Optimization",
      summary: "Eliminate mobile layout shifts and input latency across modern high-refresh displays and cellular networks.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Explore speed optimization",
    },
  ],
  "seo-and-digital-marketing-statistics-2026": [
    {
      eyebrow: "Omnichannel Growth",
      title: "Social Media Marketing",
      summary: "Monthly short-form video, custom graphic design, and multi-platform audience growth with transparent reporting.",
      href: "/services/digital-marketing/social-media-marketing/",
      ctaLabel: "See social media retainers",
    },
    {
      eyebrow: "Compounding Authority",
      title: "Content Marketing Services",
      summary: "Research-backed editorial hubs engineered for classic organic search, AI Overviews, and B2B buyer trust.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "Explore content marketing",
    },
    {
      eyebrow: "Search Visibility",
      title: "Enterprise & Growth SEO",
      summary: "Data-driven technical, on-page, and authority campaigns tied directly to qualified sessions and leads.",
      href: "/services/seo/",
      ctaLabel: "Review SEO packages",
    },
  ],
};

const categoryDefaultPillars: Record<string, PillarServiceLink[]> = {
  seo: [
    {
      eyebrow: "Technical Foundation",
      title: "Technical SEO Engineering",
      summary: "Crawlability, structured data graphs, JavaScript rendering, and Core Web Vitals optimization for search & AI visibility.",
      href: "/services/seo/technical-seo/",
      ctaLabel: "Explore technical SEO",
    },
    {
      eyebrow: "Authority & Citations",
      title: "Content Marketing",
      summary: "Citation-ready editorial hubs and answer-first guides structured for Google AI Overviews and LLM discovery.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "View content marketing",
    },
    {
      eyebrow: "Storefront Search",
      title: "E-Commerce SEO",
      summary: "Product schema, collection architecture, and commercial keyword expansion built for online revenue growth.",
      href: "/services/seo/ecommerce-seo/",
      ctaLabel: "See e-commerce SEO",
    },
  ],
  "seo-services": [
    {
      eyebrow: "Full-Stack Search",
      title: "SEO Services",
      summary: "Technical audits, strategic keyword roadmaps, authoritative content, and white-hat link acquisition under one team.",
      href: "/services/seo/",
      ctaLabel: "Explore SEO services",
    },
    {
      eyebrow: "Crawl & Index Health",
      title: "Technical SEO",
      summary: "Fix indexing bottlenecks, canonical conflicts, sitemap bloat, and JavaScript rendering delays permanently.",
      href: "/services/seo/technical-seo/",
      ctaLabel: "Inspect technical SEO",
    },
    {
      eyebrow: "Editorial Growth",
      title: "Content Marketing",
      summary: "Compounding organic demand through search-backed guides, comparison pages, and conversion copywriting.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "Review content marketing",
    },
  ],
  "web-development": [
    {
      eyebrow: "Modern Web Stack",
      title: "Next.js Development",
      summary: "Sub-second Server Components, edge caching, and built-in technical SEO engineered for commercial scale.",
      href: "/services/web-development/nextjs-development/",
      ctaLabel: "Explore Next.js builds",
    },
    {
      eyebrow: "Speed & Core Web Vitals",
      title: "Website Performance",
      summary: "Targeted LCP, INP, and CLS optimization that improves both organic search rankings and checkout conversion rates.",
      href: "/services/web-development/website-performance/",
      ctaLabel: "Check performance services",
    },
    {
      eyebrow: "Online Revenue",
      title: "E-Commerce SEO & Storefronts",
      summary: "Unite fast storefront engineering with clean collection SEO to win high-intent buyer searches.",
      href: "/services/seo/ecommerce-seo/",
      ctaLabel: "See e-commerce SEO",
    },
  ],
  "digital-marketing": [
    {
      eyebrow: "Organic Social Growth",
      title: "Social Media Marketing",
      summary: "Custom posts, short-form reels, and multi-platform community growth across Facebook, Instagram, TikTok, and LinkedIn.",
      href: "/services/digital-marketing/social-media-marketing/",
      ctaLabel: "Explore social media packages",
    },
    {
      eyebrow: "Paid Acquisition",
      title: "Paid Advertising",
      summary: "ROI-governed Google Ads and paid social campaigns backed by server-side conversion tracking.",
      href: "/services/digital-marketing/paid-advertising/",
      ctaLabel: "Review paid advertising",
    },
    {
      eyebrow: "Editorial Authority",
      title: "Content Marketing",
      summary: "Full-funnel content assets that lower blended acquisition costs and nurture high-value buyers.",
      href: "/services/digital-marketing/content-marketing/",
      ctaLabel: "See content marketing",
    },
  ],
};

export function getPillarServicesForBlog(slug: string, categorySlug: string): PillarServiceLink[] {
  return blogPillarOverrides[slug] ?? categoryDefaultPillars[categorySlug] ?? categoryDefaultPillars["seo-services"];
}

export function getRelatedPostsForBlog(
  currentSlug: string,
  categorySlug: string,
  posts: readonly BlogPost[],
  count = 3
): BlogPost[] {
  const currentIdx = Math.max(0, posts.findIndex((p) => p.slug === currentSlug));
  const allInCategory = posts.filter((p) => p.categorySlug === categorySlug);
  const catRank = Math.max(0, allInCategory.findIndex((p) => p.slug === currentSlug));
  const sameCategory = allInCategory.filter((p) => p.slug !== currentSlug);
  const otherCategory = posts.filter((p) => p.slug !== currentSlug && p.categorySlug !== categorySlug);

  // Rotate by within-category rank so every post in every category is guaranteed balanced Cluster -> Cluster links
  const rotatedSame =
    sameCategory.length > 0
      ? [
          ...sameCategory.slice(catRank % sameCategory.length),
          ...sameCategory.slice(0, catRank % sameCategory.length),
        ]
      : [];

  const rotatedOther =
    otherCategory.length > 0
      ? [
          ...otherCategory.slice(currentIdx % otherCategory.length),
          ...otherCategory.slice(0, currentIdx % otherCategory.length),
        ]
      : [];

  const picks: BlogPost[] = [];
  for (const candidate of [...rotatedSame.slice(0, 2), ...rotatedOther.slice(0, 1), ...rotatedSame, ...rotatedOther]) {
    if (picks.length >= count) break;
    if (!picks.some((p) => p.slug === candidate.slug)) {
      picks.push(candidate);
    }
  }
  return picks;
}

const industryBlogSlugMap: Record<string, string[]> = {
  fashion: [
    "ecommerce-seo-catalog-architecture-2027",
    "top-nextjs-development-agencies-ecommerce",
    "why-reddit-hates-headless-shopify",
  ],
  retail: [
    "ecommerce-seo-catalog-architecture-2027",
    "meta-ads-andromeda-creative-targeting-capi-2027",
    "agentic-commerce-guide",
  ],
  "professional-services": [
    "google-ai-mode-seo-playbook-2027",
    "best-enterprise-seo-agencies-comparison",
    "best-b2b-seo-agencies-reddit-reviews",
  ],
  "real-estate": [
    "local-seo-for-franchises-multi-location",
    "social-search-optimization-b2b-short-form-video-2027",
    "how-to-redesign-a-website-without-losing-seo",
  ],
  technology: [
    "nextjs-16-use-cache-ppr-enterprise-seo",
    "b2b-saas-seo-strategy",
    "google-ai-mode-seo-playbook-2027",
  ],
  hospitality: [
    "local-seo-for-franchises-multi-location",
    "google-ads-ai-max-guide",
    "how-much-does-custom-web-development-cost",
  ],
  "health-wellness": [
    "what-is-technical-seo",
    "how-long-does-seo-take-for-new-website",
    "why-is-my-website-not-ranking-on-google",
  ],
};

export function getRelatedPostsForIndustry(
  industrySlug: string,
  posts: readonly BlogPost[],
  count = 3
): BlogPost[] {
  const preferred = industryBlogSlugMap[industrySlug] ?? [];
  const mapped = preferred
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));

  if (mapped.length >= count) return mapped.slice(0, count);
  for (const p of posts) {
    if (mapped.length >= count) break;
    if (!mapped.some((m) => m.slug === p.slug)) mapped.push(p);
  }
  return mapped;
}
