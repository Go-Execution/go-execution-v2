import type { QnaItem } from "@/components/interactive-sections";

export const blogPostQnaPartA: Record<string, readonly QnaItem[]> = {
  "google-ads-ai-max-guide": [
    {
      question: "What is Google Ads AI Max for Search and how is it different from Performance Max?",
      answer:
        "Google Ads AI Max is an opt-in suite inside standard Search campaigns—not a separate campaign type like Performance Max. It layers broad-style keywordless matching, dynamic headline/description customization, and final URL expansion directly onto your Search ad groups while retaining search-term visibility and keyword-level controls.",
      link: { label: "Explore our Google Ads & AI Max management", href: "/services/digital-marketing/paid-advertising/" },
    },
    {
      question: "How do you prevent Google Ads AI Max from wasting spend on branded or irrelevant searches?",
      answer:
        "Apply dedicated brand exclusion lists on non-brand campaigns, configure strict URL inclusion and exclusion rules so AI Max never sends traffic to privacy or career pages, audit search-term reports weekly, and feed offline CRM qualified leads back into conversion bidding.",
    },
    {
      question: "Should small accounts with fewer than 30 conversions per month turn on Google Ads AI Max?",
      answer:
        "No. Without at least 30 to 50 verified monthly conversions per campaign and clean server-side tracking, AI Max lacks enough conversion feedback to distinguish high-intent buyers from informational searchers—often inflating CPA until volume matures.",
    },
    {
      question: "What landing page signals matter most when URL expansion is active in AI Max?",
      answer:
        "AI Max reads your server-rendered HTML headings, pricing clarity, Q&A copy, and Core Web Vitals speed to decide which landing pages match a search query—making clean SSR Next.js pages and structured service hubs essential for profitable AI Max delivery.",
      link: { label: "See our landing page development service", href: "/services/web-development/landing-page-development/" },
    },
  ],
  "agentic-commerce-guide": [
    {
      question: "What is agentic commerce and how do AI shopping agents evaluate a website?",
      answer:
        "Agentic commerce refers to autonomous AI assistants (ChatGPT shopping agents, Google Information Agents, and Perplexity Buy) researching, comparing, and initiating purchases for users. These agents read clean SSR HTML, Product/Offer JSON-LD, accessible buttons/labels, and transparent pricing—skipping heavy client-side popups and opaque quotes.",
      link: { label: "Explore headless Next.js e-commerce builds", href: "/services/web-development/ecommerce-development/" },
    },
    {
      question: "Do AI commerce agents execute JavaScript or require Server-Side Rendering (SSR)?",
      answer:
        "Most AI retrieval fetchers do not reliably run complex client-side JavaScript hydration. Rendering product titles, real-time prices, availability, shipping policies, and checkout specs in initial SSR HTML ensures agents parse your storefront accurately on the first fetch.",
    },
    {
      question: "What role do the accessibility tree and semantic HTML play in agent-ready websites?",
      answer:
        "Modern browsing agents navigate sites through the browser's accessibility tree rather than clicking random pixels. Using native button and anchor tags, clear form labels, stable layout geometry (CLS <=0.1), and ARIA states lets agents complete quotes or bookings reliably.",
    },
    {
      question: "How can an existing Shopify, BigCommerce, or WordPress store become agent-ready?",
      answer:
        "Audit raw SSR HTML against rendered DOM, validate Product/Offer/ReturnPolicy schema, unblock key AI search crawlers in robots.txt, and upgrade slow storefronts onto edge-cached Next.js App Router templates.",
      link: { label: "Audit your technical SEO & AI readiness", href: "/services/seo/technical-seo/" },
    },
  ],
  "generative-engine-optimization-geo-guide": [
    {
      question: "How is Generative Engine Optimization (GEO) different from classic SEO in 2026?",
      answer:
        "Google treats AI optimization as an extension of strong SEO fundamentals—not a separate trick. GEO emphasizes clean SSR HTML accessibility, 40–60 word answer-first passages in the top 30% of pages, verifiable original data, recent update dates, and off-site brand mentions across authoritative platforms.",
      link: { label: "Explore our enterprise SEO & GEO practice", href: "/services/seo/" },
    },
    {
      question: "Why do brand mentions across Reddit, YouTube, and review sites drive more AI citations than backlinks alone?",
      answer:
        "Large-scale AI visibility studies show third-party brand mentions correlate up to 3x more strongly with ChatGPT and Perplexity recommendations than domain backlink scores alone, because LLMs synthesize consensus across independent human discussions and review profiles.",
    },
    {
      question: "Does adding an llms.txt file improve rankings in Google AI Overviews or AI Mode?",
      answer:
        "No—Google Search explicitly confirmed that Google ignores llms.txt files for both Search and AI Overviews. Keeping a clean /llms.txt is harmless and helpful as structured documentation for non-Google AI agents, but never a substitute for strong on-page HTML and entity authority.",
    },
    {
      question: "Which AI crawlers should businesses allow in robots.txt for AI search visibility?",
      answer:
        "To stay visible in AI search answers, allow Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, and ClaudeBot in robots.txt while ensuring your core commercial and editorial content renders cleanly in server-side HTML.",
      link: { label: "Schedule a GEO & technical SEO audit", href: "/contact/" },
    },
  ],
  "iphone-duo-and-2026-tech-trends-digital-strategy": [
    {
      question: "How do multi-screen and foldable mobile devices affect website UX and Core Web Vitals?",
      answer:
        "Multi-panel and wider-aspect smartphones punish fixed-pixel containers and rigid image aspect ratios. Fluid CSS grids, responsive container queries, crisp AVIF/WebP srcsets, and thumb-zone navigation keep layouts stable (CLS <=0.1) across compact phones and unfolded displays alike.",
      link: { label: "Explore responsive custom web engineering", href: "/services/web-development/" },
    },
    {
      question: "Why does on-device AI summarization change how businesses should write mobile landing pages?",
      answer:
        "Mobile browsers and OS assistants increasingly summarize webpages before users scroll past the hero. Front-loading your exact service, transparent pricing context, proof metrics, and clear answers near the top of the page protects click-through and conversion intent.",
    },
    {
      question: "What mobile performance benchmarks should brands target for 2026 mobile-first indexing?",
      answer:
        "Target mobile Largest Contentful Paint under 2.0 seconds, Interaction to Next Paint (INP) under 150ms, Cumulative Layout Shift under 0.05, 48x48px minimum tap targets, and clickable tel: conversion links.",
      link: { label: "See our Core Web Vitals optimization service", href: "/services/web-development/website-performance/" },
    },
    {
      question: "Should businesses build a responsive web app or a dedicated mobile app for modern mobile users?",
      answer:
        "Start with a sub-second mobile-first Next.js web platform to capture search and ad traffic cleanly; add a React Native or Flutter mobile app once repeat daily retention, push notifications, or offline workflows drive core customer lifetime value.",
    },
  ],
  "seo-and-digital-marketing-statistics-2026": [
    {
      question: "How much of search traffic is now influenced by Google AI Overviews and zero-click answers?",
      answer:
        "Industry studies show AI Overviews appear on roughly half of informational and commercial-research queries while AI-referred sessions grew over 500% year over year—making answer-first Q&A structure and Page-1 CTR optimization critical to capturing high-intent clicks.",
      link: { label: "Explore enterprise SEO & AI visibility services", href: "/services/seo/" },
    },
    {
      question: "How do ChatGPT and AI local referrals convert compared to traditional organic clicks?",
      answer:
        "Published attribution studies report AI-referred local and commercial visitors often convert several times higher than broad organic clicks because buyers finish comparison research inside the AI conversation and arrive on your site ready to inquire.",
    },
    {
      question: "Which Core Web Vitals metric causes the highest hidden conversion loss in 2026?",
      answer:
        "Interaction to Next Paint (INP) is the most commonly overlooked bottleneck—sluggish mobile tap and form delays above 200ms silently kill form completions and checkout conversions even when initial visual load looks fast.",
      link: { label: "Fix LCP, INP, and CLS on your website", href: "/services/web-development/website-performance/" },
    },
    {
      question: "How often does Go Execution update its SEO and digital marketing benchmark statistics?",
      answer:
        "Our research team reviews and refreshes benchmark citations periodically against Google Search Central documentation, Whitespark local ranking studies, and live client telemetry so practitioners rely on current data.",
    },
  ],
  "why-is-my-website-not-ranking-on-google": [
    {
      question: "Why am I not ranking on Google even though my website is live and indexed?",
      answer:
        "Being indexed only means Google stored your URL—not that it trusts it over Page-1 competitors. The top culprits are weak search-intent alignment, thin generic copy lacking concrete buyer Q&As, keyword cannibalization across similar pages, slow mobile Core Web Vitals, or insufficient topical and local authority.",
      link: { label: "Explore our technical SEO remediation service", href: "/services/seo/technical-seo/" },
    },
    {
      question: "How do I check if a hidden technical bug is blocking my website from ranking?",
      answer:
        "Open Google Search Console's Page Indexing report and inspect your key URLs for accidental noindex meta tags, robots.txt disallow rules, mismatched canonical URLs, 4xx/5xx server errors, or 'Crawled – currently not indexed' thin-content flags.",
    },
    {
      question: "Why does Google rank my site on pages 3 to 7 (positions 25–70) with high impressions and zero clicks?",
      answer:
        "Ranking between positions 20 and 70 proves Google recognizes topical relevance, but competitors beat you on depth, internal link authority, page speed, or CTR-aligned titles. Adding answer-first Q&A blocks, tightening titles, and strengthening internal links pushes striking-distance pages onto Page 1.",
    },
    {
      question: "Can switching from a slow template site to Next.js immediately help rankings recover?",
      answer:
        "Upgrading a bloated, slow template to a clean SSR Next.js build removes technical speed and rendering drag—especially on mobile—and creates a strong foundation when paired with proper 301 redirect mapping and intent-focused copy.",
      link: { label: "Request a free Google ranking diagnostic", href: "/contact/" },
    },
  ],
  "how-long-does-seo-take-for-new-website": [
    {
      question: "How long does it realistically take for a new website to get Google traffic?",
      answer:
        "A properly engineered new website typically gets indexed within 1 to 3 weeks, starts earning long-tail impressions in weeks 4 to 8, and builds consistent commercial clicks between months 3 and 6—with compounding Page-1 momentum across months 6 to 12 depending on niche competition.",
      link: { label: "Explore small business & startup SEO services", href: "/services/seo/small-business-seo/" },
    },
    {
      question: "How long does SEO take to set up before Google starts recrawling updates?",
      answer:
        "Foundational technical setup—XML sitemap submission, Search Console verification, clean canonicals, Google Business Profile optimization, and core service-page targeting—takes 2 to 4 weeks to implement cleanly, after which Googlebot typically recrawls priority pages within days.",
    },
    {
      question: "How long do on-page SEO changes take to move existing rankings?",
      answer:
        "On established domains already earning impressions, sharp title/meta CTR upgrades, internal link fixes, and GSC-aligned Q&A additions often register ranking and click movement within 14 to 45 days.",
    },
    {
      question: "What accelerates a new website's SEO timeline safely without risking spam penalties?",
      answer:
        "Launch on fast SSR HTML, publish dedicated high-intent service pages (not a single thin homepage), claim consistent Google Business Profile, Bing Places, and industry directory citations, and build genuine brand mentions and reviews early.",
      link: { label: "Compare monthly SEO growth packages", href: "/pricing/" },
    },
  ],
  "custom-web-development-vs-website-builders": [
    {
      question: "When does custom web development outperform website builders like Wix or Squarespace?",
      answer:
        "Custom web development outperforms website builders the moment organic SEO, sub-second mobile speed, paid-ad conversion rate, or custom CRM/API integrations drive revenue. Builders lock you into bloated shared scripts and rigid SEO controls that cap long-term growth.",
      link: { label: "Explore custom web development services", href: "/services/web-development/custom-web-development/" },
    },
    {
      question: "Are website builders actually cheaper over a 3-year business lifecycle?",
      answer:
        "Usually not for growing companies. Monthly app subscriptions, higher Google Ads CPCs from slow landing pages, lost organic traffic, and an eventual full rebuild typically cost far more over 3 years than building cleanly on Next.js or custom WordPress upfront.",
    },
    {
      question: "Can non-technical staff still update content easily on a custom-engineered website?",
      answer:
        "Yes. Pairing a custom Next.js frontend with a headless CMS (Sanity, DatoCMS, Contentful, or custom WordPress blocks) gives marketing teams clean visual editing without sacrificing code speed or layout integrity.",
    },
    {
      question: "Do you retain full source-code ownership with custom development versus SaaS builders?",
      answer:
        "With SaaS website builders, you rent your website and cannot export clean code if pricing spikes. With Go Execution custom development, you own 100% of the GitHub repository, design files, and hosting infrastructure permanently.",
    },
  ],
  "how-much-does-custom-web-development-cost": [
    {
      question: "How much does custom web development cost for a small business vs. an enterprise in 2026?",
      answer:
        "At Go Execution, focused single-page landing builds start at $499, multi-page business websites range from $999 to $1,499, Corporate custom architectures start at $2,599, and Enterprise Plus Next.js, headless commerce, or API-integrated platforms start at $4,599+ based on technical scope.",
      link: { label: "Review all transparent website pricing tiers", href: "/pricing/" },
    },
    {
      question: "What technical factors influence custom web application pricing the most?",
      answer:
        "Key cost drivers include total unique page templates, custom interactive apps (MLS/IDX search, portals, calculators), headless e-commerce checkout complexity, CRM/ERP API integrations, and zero-loss SEO migration volume.",
    },
    {
      question: "What is the best Next.js development agency pricing model—fixed scope or hourly?",
      answer:
        "Fixed-scope milestone pricing protects business buyers from open-ended agency billing surprises. We scope every page, integration, and QA deliverable upfront so you know exact total investment before engineering begins.",
      link: { label: "Explore our Next.js development practice", href: "/services/web-development/nextjs-development/" },
    },
    {
      question: "Are technical SEO setup, mobile responsiveness, and Core Web Vitals included in the build cost?",
      answer:
        "Yes. Every custom web build at Go Execution includes mobile-first responsive engineering, SSR/SSG SEO architecture, Schema.org JSON-LD, XML sitemaps, and Core Web Vitals verification—never billed as surprise add-ons.",
    },
  ],
  "wordpress-vs-nextjs-for-business-websites": [
    {
      question: "Is Next.js better than WordPress for enterprise SEO and Core Web Vitals?",
      answer:
        "Yes for speed-critical and high-competition sites. Next.js eliminates WordPress database query overhead and third-party plugin bloat, shipping pre-rendered HTML and tiny JavaScript bundles that consistently achieve green LCP and INP scores across mobile devices.",
      link: { label: "Explore enterprise Next.js development", href: "/services/web-development/nextjs-development/" },
    },
    {
      question: "When is custom WordPress still the right choice for a business website?",
      answer:
        "Custom block-based WordPress remains a strong choice for content-heavy editorial teams that rely on native WordPress publishing workflows and want lower upfront build complexity—provided you avoid heavy page builders and keep plugins minimal.",
      link: { label: "Explore bloat-free WordPress development", href: "/services/web-development/wordpress-development/" },
    },
    {
      question: "Can we migrate from WordPress to Next.js without losing existing Google rankings?",
      answer:
        "Yes. By preserving exact URL slugs (or mapping 1-hop 301 redirects), keeping canonical tags and metadata intact, and validating SSR HTML output before DNS cutover, WordPress-to-Next.js migrations typically lift rankings due to dramatic speed gains.",
    },
    {
      question: "Can we keep WordPress as our backend CMS while running Next.js on the frontend?",
      answer:
        "Yes. A headless WordPress + Next.js setup lets your team continue drafting blog posts in WordPress while visitors and Googlebot experience sub-second Next.js edge delivery.",
    },
  ],
  "what-is-technical-seo": [
    {
      question: "What is technical SEO and why must it come before content and link building?",
      answer:
        "Technical SEO is the engineering foundation that lets search engines and AI crawlers discover, render, index, and trust your website—covering crawlability, XML sitemaps, canonicals, HTTPS security headers, SSR HTML, Core Web Vitals, and Schema.org structured data. Without it, great content stays invisible.",
      link: { label: "Explore our enterprise technical SEO services", href: "/services/seo/technical-seo/" },
    },
    {
      question: "What are the most common JavaScript crawlability issues on modern React and Next.js sites?",
      answer:
        "The biggest JavaScript SEO issues are rendering primary copy or links only after client-side API calls, conflicting canonical tags between raw HTML and hydrated JS, uncached slow images, and infinite parameterized filter URLs draining crawl budget.",
    },
    {
      question: "How do Core Web Vitals (LCP, INP, CLS) factor into a technical SEO audit?",
      answer:
        "Google evaluates real-user 75th-percentile field metrics: Largest Contentful Paint <=2.5s, Interaction to Next Paint <=200ms, and Cumulative Layout Shift <=0.1. Passing all three removes page-experience friction and lifts mobile conversion rates.",
    },
    {
      question: "What structured data (Schema.org) types deliver the highest technical value in 2026?",
      answer:
        "Prioritize connected JSON-LD `@graph` markup using Organization, LocalBusiness, WebSite, WebPage, BreadcrumbList, Service, Product/Offer (for e-commerce), and Article with named Author/Reviewer credentials—always matching visible page content 100%.",
    },
  ],
};
