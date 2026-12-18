import type { QnaItem } from "@/components/interactive-sections";

export type MetaOverride = {
  seoTitle: string;
  description: string;
};

export const serviceCategoryMetaOverrides: Record<string, MetaOverride> = {
  "web-development": {
    seoTitle: "Custom Web Development Services & Next.js Agency | Go Execution",
    description:
      "Custom web development services built on Next.js, React, and headless architectures for sub-second speed, technical SEO, and higher lead conversion.",
  },
  seo: {
    seoTitle: "Enterprise SEO Services & Technical Search Agency | Go Execution",
    description:
      "Enterprise SEO services engineered for large-scale crawlability, Next.js JavaScript SEO, structured data, and compounding B2B and e-commerce pipeline.",
  },
  "digital-marketing": {
    seoTitle: "Digital Marketing Execution, PPC & CRO Agency | Go Execution",
    description:
      "Accountable digital marketing execution combining Google Ads AI Max, paid social, B2B CRO, and server-side attribution for measurable ROAS growth.",
  },
  "design-branding": {
    seoTitle: "Brand Execution, Identity Systems & Graphic Design | Go Execution",
    description:
      "Strategic brand identity systems, custom vector logos, and executive marketing collateral engineered for cross-channel authority and conversion.",
  },
  video: {
    seoTitle: "2D & 3D Video Animation & B2B Explainer Studio | Go Execution",
    description:
      "B2B 2D and 3D video animation services, industrial product renders, and conversion-scripted explainer videos delivered in 4K across all ratios.",
  },
  "mobile-app-development": {
    seoTitle: "Full-Cycle Custom Mobile App Development Services | Go Execution",
    description:
      "Full-cycle custom React Native and Flutter mobile app development for iOS and Android—engineered for 60fps UX, secure APIs, and scalable retention.",
  },
};

export const serviceCategoryQna: Record<string, readonly QnaItem[]> = {
  "web-development": [
    {
      question: "What do custom web development services include compared to off-the-shelf templates?",
      answer:
        "Custom web development services cover bespoke UX architecture, modular React and Next.js or clean WordPress engineering, custom CRM/ERP API integrations, server-rendered technical SEO, and strict Core Web Vitals tuning. Unlike bloated templates packed with vulnerable plugins, custom builds load under one second and scale without technical debt.",
      link: { label: "Explore custom web engineering deliverables", href: "/services/web-development/custom-web-development/" },
    },
    {
      question: "Should an enterprise business choose Next.js, custom WordPress, or headless e-commerce?",
      answer:
        "Choose Next.js App Router for maximum Core Web Vitals speed, complex web apps, or high-SKU headless Shopify and BigCommerce storefronts. Choose custom Gutenberg WordPress when marketing teams need familiar editorial workflows without visual page-builder bloat.",
      link: { label: "Compare Next.js development capabilities", href: "/services/web-development/nextjs-development/" },
    },
    {
      question: "How does custom web development consulting protect existing Google search rankings?",
      answer:
        "Before touching code, our web consultants audit every indexed URL, backlink profile, canonical tag, and high-traffic query. We preserve URL equity via exact 1-hop 301 redirects, server-side HTML rendering, and verified Schema.org graphs so migrations grow traffic instead of dropping rankings.",
      link: { label: "See our zero-loss website redesign process", href: "/services/web-development/website-redesign/" },
    },
    {
      question: "How long does it take to engineer and launch bespoke web development solutions?",
      answer:
        "Focused paid-campaign landing pages launch in 1 to 2 weeks. Custom corporate Next.js websites typically ship in 4 to 6 weeks, while headless e-commerce platforms and multi-integration web applications run 6 to 10 weeks with weekly staging demos.",
      link: { label: "Compare transparent website pricing plans", href: "/pricing/" },
    },
    {
      question: "Can Go Execution build websites specifically for regulated or specialized industries?",
      answer:
        "Yes. We engineer custom platforms tailored to Real Estate MLS/IDX search, Fashion headless storefronts, CPA and accounting firms, hospitality direct booking, B2B SaaS portals, and HIPAA-conscious healthcare practices.",
      link: { label: "Browse our industry web solutions", href: "/industries/" },
    },
    {
      question: "Who owns the source code, GitHub repository, and cloud hosting after launch?",
      answer:
        "Your company owns 100% of the repository, Figma design system, and Vercel or AWS hosting accounts from day one. We provide complete technical documentation and optional monthly SLA support without vendor lock-in.",
    },
  ],
  seo: [
    {
      question: "What makes enterprise SEO services different from standard monthly SEO retainers?",
      answer:
        "Enterprise SEO services tackle complex multi-thousand-page crawl budgets, JavaScript rendering on React and Next.js sites, programmatic taxonomy canonicalization, structured entity graphs, and revenue attribution across multiple business units—going far beyond basic blog posting and surface-level meta edits.",
      link: { label: "Dive into technical SEO engineering", href: "/services/seo/technical-seo/" },
    },
    {
      question: "What does a large-scale SEO expert audit during the first 30 days?",
      answer:
        "During the first 30 days, our senior SEO architects audit server crawl logs, Google Search Console indexing gaps, Core Web Vitals (LCP, INP, CLS), internal link equity distribution, keyword cannibalization, and high-impression striking-distance queries to ship immediate commercial quick wins.",
      link: { label: "Read our enterprise vs. traditional SEO guide", href: "/enterprise-seo-vs-traditional-seo/" },
    },
    {
      question: "How do your enterprise SEO consulting engagements optimize for Google AI Overviews and ChatGPT?",
      answer:
        "We engineer server-side HTML parity so AI crawlers (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot) read every key fact without JavaScript blockers, format pages with 40–60 word answer-first Q&A blocks, and reinforce authoritative entity citations across Google Business Profile, Bing Places, and industry platforms.",
      link: { label: "Read our 2026 GEO optimization playbook", href: "/generative-engine-optimization-geo-guide/" },
    },
    {
      question: "Do you offer specialized SEO services for fashion e-commerce, real estate, and CPA firms?",
      answer:
        "Yes. Our search strategists run dedicated playbooks for high-SKU fashion and consumer goods e-commerce, commercial and residential real estate brokerages, accounting and CPA firms, B2B SaaS, and multi-location healthcare clinics.",
      link: { label: "See our e-commerce SEO practice", href: "/services/seo/ecommerce-seo/" },
    },
    {
      question: "How long until enterprise SEO campaigns generate qualified inbound pipeline?",
      answer:
        "Technical crawl fixes and Page-1 CTR optimizations often lift impressions and clicks within 30 to 60 days. Competitive non-branded commercial keywords typically reach Page 1 across months 3 to 6, compounding in ROI throughout months 6 to 12.",
      link: { label: "Explore transparent SEO package tiers", href: "/pricing/" },
    },
    {
      question: "How do you report enterprise SEO performance without hiding behind vanity metrics?",
      answer:
        "We connect Google Search Console, GA4, call tracking, and CRM lead stages so executive dashboards track non-branded commercial rankings, qualified consultation requests, assisted revenue, and cost per acquisition.",
    },
  ],
  "digital-marketing": [
    {
      question: "What does full-funnel digital marketing execution include at Go Execution?",
      answer:
        "Our digital marketing execution unites Google Ads and AI Max search campaigns, Meta and TikTok paid social, conversion rate optimization (CRO), content marketing, and server-side Conversions API tracking so every marketing dollar is accountable to closed pipeline.",
      link: { label: "Explore PPC and Google Ads management", href: "/services/digital-marketing/paid-advertising/" },
    },
    {
      question: "How do you achieve marketing execution at scale without rising customer acquisition costs?",
      answer:
        "Rising CPA usually stems from slow landing pages, broad-match ad waste, and broken browser pixel tracking. We pair sub-second dedicated landing pages with strict negative keyword governance and server-side Meta CAPI and TikTok Events API matching to continually lower cost per qualified lead.",
      link: { label: "See our B2B CRO methodology", href: "/services/digital-marketing/conversion-optimisation/" },
    },
    {
      question: "How do paid advertising and organic content marketing work together?",
      answer:
        "Paid search reveals which exact commercial queries and value propositions convert buyers within days. We immediately feed those proven terms into SEO landing pages, industry hubs, and authority content so organic rankings steadily absorb acquisition volume.",
      link: { label: "Explore content marketing strategy", href: "/services/digital-marketing/content-marketing/" },
    },
    {
      question: "Do you manage multi-platform social media marketing and short-form video campaigns?",
      answer:
        "Yes. We produce custom graphics, short-form vertical reels, community engagement, and paid distribution across Facebook, Instagram, TikTok, LinkedIn, and YouTube Shorts with clear monthly performance reporting.",
      link: { label: "Review social media marketing packages", href: "/services/digital-marketing/social-media-marketing/" },
    },
    {
      question: "Who retains administrative access to our Google Ads, Meta, and TikTok ad accounts?",
      answer:
        "You own 100% of every ad account, pixel, audience list, and historical campaign dataset. We operate as an authorized partner inside your Business Manager so your attribution data stays yours permanently.",
    },
    {
      question: "How quickly can Go Execution audit and relaunch underperforming ad campaigns?",
      answer:
        "Complete ad account audits, server-side conversion tracking setup, negative keyword cleanup, and restructured high-intent campaign launches are typically completed within 7 to 10 business days.",
      link: { label: "Request a free paid media audit", href: "/contact/" },
    },
  ],
  "design-branding": [
    {
      question: "What does strategic brand execution cover beyond designing a standalone logo?",
      answer:
        "Strategic brand execution builds a complete visual system: primary and responsive logo lockups, WCAG-accessible color tokens, editorial typography scales, brand usage books, executive stationery, and reusable UI design tokens that keep your website, pitch decks, and social ads unmistakably cohesive.",
      link: { label: "Explore complete brand identity systems", href: "/services/design-branding/brand-identity/" },
    },
    {
      question: "How does cohesive graphic and creative design directly improve conversion rates?",
      answer:
        "Buyers judge enterprise credibility within milliseconds. Clean typographic hierarchy, high-contrast visual framing, and consistent campaign creative reduce perceived risk, raise paid social click-through rates, and lift consultation form completions.",
      link: { label: "See our creative design services", href: "/services/design-branding/creative-design/" },
    },
    {
      question: "What file formats and usage rights do we receive with our logo and brand kit?",
      answer:
        "You receive 100% full copyright ownership and production-ready master files across SVG, EPS, AI, PDF, high-resolution PNG, CMYK print specs, and Figma component libraries ready for both print vendors and frontend engineers.",
      link: { label: "Explore custom logo design deliverables", href: "/services/design-branding/logo-design/" },
    },
    {
      question: "Can you refresh an outdated corporate brand without alienating existing customers?",
      answer:
        "Yes. Through evolutionary brand modernization, we retain recognizable brand equity while upgrading geometric precision, color contrast, typography, and digital responsiveness so existing clients feel immediate elevation rather than confusion.",
    },
    {
      question: "How long does a complete brand identity and collateral design sprint take?",
      answer:
        "Custom logo concepts deliver initial directions within 5 to 7 business days, while full brand identity systems including guidelines, stationery, and digital templates typically complete in 3 to 5 weeks.",
      link: { label: "Check logo and branding package pricing", href: "/pricing/" },
    },
    {
      question: "Can Go Execution roll our new brand identity straight into a custom Next.js website?",
      answer:
        "Yes. Because our brand designers and frontend engineers share the exact same Figma design tokens, your new palette, spacing, and typography translate cleanly into production web code without agency translation loss.",
    },
  ],
  video: [
    {
      question: "What types of 2D and 3D video animation services does Go Execution produce?",
      answer:
        "We produce conversion-scripted 2D character and SaaS motion graphics, photorealistic 3D product and industrial animations, architectural visualizations, and 60-to-90-second B2B explainer videos engineered for web heroes, trade shows, and paid social.",
      link: { label: "Explore 2D animation services", href: "/services/video/2d-animation/" },
    },
    {
      question: "When should a B2B company choose 3D product animation over 2D motion graphics?",
      answer:
        "Choose 3D product animation when you need exploded mechanical views, photorealistic hardware textures, industrial machinery demos, or pre-manufacturing prototypes. Choose 2D motion graphics for software UI walkthroughs, SaaS workflows, and character-led brand storytelling.",
      link: { label: "Explore 3D product animation services", href: "/services/video/3d-animation/" },
    },
    {
      question: "Does your B2B animation agency handle scriptwriting, voiceover, and sound design?",
      answer:
        "Yes—every video engagement is turnkey from concept through final master. We write conversion-focused scripts with 3-second retention hooks, design custom styleframes and storyboards, cast professional voice talent, and mix bespoke sound design.",
      link: { label: "Explore B2B explainer video production", href: "/services/video/explainer-videos/" },
    },
    {
      question: "Which video aspect ratios and resolutions are included for web and social campaigns?",
      answer:
        "Final masters ship in crisp 4K and 1080p web-optimized MP4/WebM formats, with optional multi-ratio social cutdowns (16:9 landscape for web heroes/YouTube, 1:1 square for LinkedIn, and 9:16 vertical for TikTok and Reels) plus burned-in captions for muted feeds.",
    },
    {
      question: "How long does corporate video animation production take from kickoff to delivery?",
      answer:
        "A 60-second 2D explainer video or motion graphics launch asset typically takes 3 to 4 weeks across script, storyboard, styleframe, animation, and sound-mix approvals. Photorealistic 3D product animations generally run 4 to 6 weeks.",
      link: { label: "View video animation package pricing", href: "/pricing/" },
    },
    {
      question: "How do animated videos improve website SEO and landing page conversion rates?",
      answer:
        "High-retention hero and explainer videos clarify complex products in under 60 seconds, increase dwell time, reduce bounce rates on paid landing pages, and pair cleanly with compressed web playback so Core Web Vitals stay green.",
    },
  ],
  "mobile-app-development": [
    {
      question: "What does full-cycle custom mobile app development include from concept to App Store?",
      answer:
        "Full-cycle mobile app development covers product discovery, interactive Figma UI/UX prototyping, cross-platform React Native or Flutter engineering, secure backend APIs and authentication, automated QA testing, and Apple App Store plus Google Play submission.",
      link: { label: "Explore custom mobile app engineering", href: "/services/mobile-app-development/custom-mobile-app-development/" },
    },
    {
      question: "Should we build a cross-platform React Native/Flutter app or separate native iOS and Android apps?",
      answer:
        "For 90% of commercial SaaS, marketplace, fintech, and consumer apps, React Native or Flutter delivers 60fps native-feel UI across iOS and Android from one shared TypeScript/Dart codebase—cutting build cost and maintenance time by up to 40%.",
    },
    {
      question: "Can custom mobile app developers integrate with our existing web backend, CRM, or payment gateway?",
      answer:
        "Yes. We build clean REST and GraphQL API layers connecting mobile apps seamlessly to Stripe, Plaid, Salesforce, HubSpot, custom PostgreSQL/Supabase databases, push notifications, and real-time GPS or wearable telemetry.",
      link: { label: "See our full-stack web engineering practice", href: "/services/web-development/" },
    },
    {
      question: "How long does it take to design and launch a production MVP mobile application?",
      answer:
        "A focused cross-platform MVP with authentication, core workflows, and live API integrations typically launches in 8 to 12 weeks across bi-weekly TestFlight and Android beta builds so stakeholders test real device performance early.",
    },
    {
      question: "How do you handle mobile security, offline resilience, and compliance requirements?",
      answer:
        "We enforce encrypted token storage, biometric authentication, role-based API authorization, offline-first local state syncing, and strict privacy controls aligned with HIPAA-conscious healthcare and PCI-compliant payment workflows.",
    },
    {
      question: "Do we own the full mobile source code and Apple/Google developer accounts?",
      answer:
        "Yes. Apps publish directly under your organization's Apple Developer and Google Play Console accounts, and you hold 100% ownership of all repositories, CI/CD pipelines, and design systems.",
      link: { label: "Book a mobile architecture session", href: "/contact/" },
    },
  ],
};

export const subServiceMetaOverridesA: Record<string, MetaOverride> = {
  "custom-web-development": {
    seoTitle: "Custom Web Development Service & Web App Agency | Go Execution",
    description:
      "Bespoke custom web development services built on React, Next.js, and TypeScript—engineered for sub-second speed, custom APIs, and higher lead conversion.",
  },
  "nextjs-development": {
    seoTitle: "Enterprise Next.js Development Agency for SEO | Go Execution",
    description:
      "Top enterprise Next.js development agency building SEO-first marketing sites, headless commerce, and sub-second React apps with 99+ Core Web Vitals.",
  },
  "ecommerce-development": {
    seoTitle: "Next.js & BigCommerce Headless eCommerce Agency | Go Execution",
    description:
      "High-performance headless Shopify, BigCommerce, and Next.js eCommerce development engineered for instant checkout, Core Web Vitals, and higher AOV.",
  },
  "wordpress-development": {
    seoTitle: "Custom WordPress Development Without Bloat | Go Execution",
    description:
      "Custom block-based WordPress and headless CMS development engineered for fast load speeds, technical SEO hygiene, and zero plugin bloat.",
  },
  "landing-page-development": {
    seoTitle: "High-Converting Landing Page Development USA | Go Execution",
    description:
      "Sub-second landing page development for US paid search, Meta, and TikTok campaigns—engineered for higher Quality Scores and measurable CPA drops.",
  },
  "website-redesign": {
    seoTitle: "Website Redesign Without Losing SEO Rankings | Go Execution",
    description:
      "Zero-loss website redesign and SEO site migration agency. Protect traffic with exact 301 redirect mapping, SSR speed upgrades, and conversion-first UX.",
  },
  "website-performance": {
    seoTitle: "Next.js Speed & Core Web Vitals Optimization | Go Execution",
    description:
      "Fix slow LCP, INP, and CLS on Next.js, React, and WordPress marketing sites. Achieve green Core Web Vitals, faster conversions, and stronger rankings.",
  },
  "technical-seo": {
    seoTitle: "Enterprise Technical SEO & Next.js SEO Agency | Go Execution",
    description:
      "Enterprise technical SEO agency specializing in Next.js JavaScript crawlability, structured data graphs, log-file audits, and large-scale indexing fixes.",
  },
  "local-seo": {
    seoTitle: "Local SEO Services for Dallas, Real Estate & CPAs | Go Execution",
    description:
      "Dominate Google Maps and local pack rankings with GBP optimization, localized service hubs, review velocity, and clean NAP citations nationwide.",
  },
  "ecommerce-seo": {
    seoTitle: "E-Commerce & Fashion Store SEO Agency | Go Execution",
    description:
      "Specialized e-commerce SEO for fashion stores, Next.js storefronts, and high-SKU catalogs—fixing faceted crawl bloat, Product schema, and organic revenue.",
  },
  "small-business-seo": {
    seoTitle: "Small Business SEO Services & Growth Retainers | Go Execution",
    description:
      "ROI-focused small business SEO packages with clear 90-day milestones, technical cleanup, local rankings, and transparent monthly lead reporting.",
  },
};

export const subServiceQnaPartA: Record<string, readonly QnaItem[]> = {
  "custom-web-development": [
    {
      question: "When should a business invest in a custom web development service over website builders?",
      answer:
        "Invest in a custom web development service when template builders throttle your Core Web Vitals, restrict custom CRM/ERP workflows, or block technical SEO control. Custom React, TypeScript, and Next.js engineering delivers sub-second load speeds, tailored conversion funnels, and unlimited architectural scalability.",
      link: { label: "Compare custom development vs. website builders", href: "/custom-web-development-vs-website-builders/" },
    },
    {
      question: "Do you provide custom JavaScript and frontend development services for complex web applications?",
      answer:
        "Yes. Our senior engineers build custom TypeScript, React 19, and Next.js web applications—including client portals, interactive pricing calculators, IDX/MLS search tools, and API-driven SaaS dashboards with clean automated testing and zero UI jank.",
    },
    {
      question: "Do you offer white-label or embedded custom web development for agencies?",
      answer:
        "Yes. Marketing and creative agencies regularly partner with Go Execution as their senior engineering pod to turn Figma brand designs into production-grade Next.js or clean WordPress builds with strict Core Web Vitals and SEO QA.",
      link: { label: "Discuss an agency engineering partnership", href: "/contact/" },
    },
    {
      question: "How much does custom web application and corporate website development cost?",
      answer:
        "Structured corporate custom web builds start at $2,599 and scale to $4,599+ for Enterprise Plus architectures with custom API integrations, headless CMS setups, and multi-step interactive applications—all scoped at fixed milestones.",
      link: { label: "Read our 2026 custom web development cost breakdown", href: "/how-much-does-custom-web-development-cost/" },
    },
    {
      question: "How is technical SEO built into your custom web solutions from day one?",
      answer:
        "Every route ships with Server-Side Rendering or Static Generation, exact canonical tags, clean semantic HTML headings, AVIF/WebP responsive images, dynamic XML sitemaps, and connected JSON-LD Schema before launch day.",
      link: { label: "Explore our technical SEO practice", href: "/services/seo/technical-seo/" },
    },
    {
      question: "How do you handle QA, browser compatibility, and post-launch code ownership?",
      answer:
        "Every build undergoes cross-device desktop and mobile QA, accessibility audits, and Lighthouse verification before deploying directly into your GitHub and cloud accounts with 100% client source-code ownership.",
    },
  ],
  "nextjs-development": [
    {
      question: "What makes Go Execution a top enterprise Next.js development agency for SEO?",
      answer:
        "Unlike generalist dev shops that ship client-heavy React SPAs invisible to search crawlers, Go Execution engineers Next.js App Router sites with Server Components, static generation, inline critical CSS, exact canonical hygiene, and connected Schema.org graphs so pages rank fast and pass Core Web Vitals out of the box.",
      link: { label: "Compare top Next.js agencies for enterprise sites", href: "/top-nextjs-development-agencies-ecommerce/" },
    },
    {
      question: "Which agencies are recommended for building SEO-friendly marketing websites using Next.js?",
      answer:
        "Look for a Next.js agency that combines App Router engineering with in-house technical SEO architects. Go Execution builds marketing sites where every landing page, blog post, and case study renders full HTML on the server for Googlebot, Google AI Overviews, and ChatGPT crawlers.",
      link: { label: "Explore our Next.js technical SEO services", href: "/services/seo/technical-seo/" },
    },
    {
      question: "Can you pair headless CMS platforms like DatoCMS, Sanity, or Contentful with Next.js?",
      answer:
        "Yes. We architect high-performance Next.js frontends connected to DatoCMS, Sanity, Contentful, Strapi, or headless WordPress with on-demand ISR revalidation so marketing teams publish instantaneously without waiting for full rebuilds or losing edge speed.",
    },
    {
      question: "Do you offer Next.js infrastructure engineering and staff augmentation services?",
      answer:
        "Yes. Beyond turnkey builds, enterprises engage Go Execution for Next.js App Router migrations (Pages Router to App Router), Vercel/AWS edge caching architecture, and embedded senior React/TypeScript staff augmentation.",
      link: { label: "Scope your Next.js engineering sprint", href: "/contact/" },
    },
    {
      question: "Is Next.js suitable for small and midsize companies or only large enterprises?",
      answer:
        "Next.js excels for ambitious small and midsize companies as well as enterprises—giving growing brands the exact same sub-second load speeds, security, and zero-plugin reliability enjoyed by Fortune 500 platforms at predictable fixed-scope pricing.",
      link: { label: "View Next.js website pricing packages", href: "/pricing/" },
    },
    {
      question: "How does Next.js compare to WordPress for B2B lead generation and organic rankings?",
      answer:
        "Next.js eliminates plugin vulnerabilities, cuts JavaScript blocking time, and consistently beats heavy WordPress themes on mobile LCP and INP—directly boosting paid Quality Scores and organic conversion rates.",
      link: { label: "Read WordPress vs. Next.js performance comparison", href: "/wordpress-vs-nextjs-for-business-websites/" },
    },
  ],
  "ecommerce-development": [
    {
      question: "Can Go Execution build a BigCommerce or Shopify headless storefront on Next.js?",
      answer:
        "Yes. We engineer production headless BigCommerce and Shopify storefronts powered by Next.js App Router, Storefront GraphQL APIs, edge-cached collection pages, and frictionless 1-click checkout flows designed to boost mobile conversion rates and average order value.",
      link: { label: "Read why Next.js is replacing legacy headless Shopify", href: "/nextjs-replacing-headless-shopify-enterprise-ecommerce/" },
    },
    {
      question: "What is the best platform to deploy an SEO-optimized Next.js e-commerce app?",
      answer:
        "Vercel paired with Next.js App Router is the gold-standard deployment platform for SEO-optimized e-commerce—providing global edge caching, instant incremental static regeneration (ISR) when inventory or prices change, automatic AVIF/WebP image optimization, and sub-200ms TTFB worldwide.",
    },
    {
      question: "How do headless commerce and Jamstack architectures improve e-commerce conversion rates?",
      answer:
        "Decoupling the storefront frontend from legacy monolithic themes cuts mobile page loads from 4+ seconds down to under 1 second. Faster product filtering, instant cart drawers, and zero layout shift directly reduce mobile checkout abandonment.",
      link: { label: "See our e-commerce SEO optimization services", href: "/services/seo/ecommerce-seo/" },
    },
    {
      question: "How do you prevent SEO traffic loss when migrating an existing store to headless Next.js?",
      answer:
        "We map every product, collection, and editorial URL to exact 1-hop 301 redirects, preserve canonical tags and Product/Offer structured data, canonicalize noisy filter parameters, and monitor Google Search Console logs daily through launch.",
      link: { label: "Explore zero-loss website redesign migrations", href: "/services/web-development/website-redesign/" },
    },
    {
      question: "Can you integrate ERP, inventory, subscriptions, and server-side ad tracking into our store?",
      answer:
        "Yes. We integrate NetSuite, Klaviyo, Recharge, Stripe, shipping calculators, and server-side Meta CAPI, TikTok Events API, and Google Enhanced Conversions with purchase event deduplication so paid scaling stays profitable.",
    },
    {
      question: "Which e-commerce verticals benefit most from custom Next.js storefronts?",
      answer:
        "High-SKU fashion and apparel brands, DTC nutrition/wellness subscriptions, luxury retail, and multi-catalog B2B wholesale distributors see the largest lift in organic search velocity and checkout conversion.",
      link: { label: "Explore Fashion & Apparel digital solutions", href: "/industries/fashion/" },
    },
  ],
  "wordpress-development": [
    {
      question: "How does custom WordPress development avoid the speed and security issues of theme builders?",
      answer:
        "We never install heavy multipurpose themes or 40 competing plugins. We author lightweight custom Gutenberg block themes with lean PHP/CSS, strict asset loading, server-level caching, and hardened security headers so your WordPress site passes Core Web Vitals.",
    },
    {
      question: "Can you combine WordPress as a headless CMS with a Next.js frontend?",
      answer:
        "Yes. If your editorial team loves the WordPress dashboard but needs enterprise Next.js frontend speed, we connect WPGraphQL or REST endpoints to a statically generated Next.js App Router frontend with instant webhook revalidation.",
      link: { label: "Explore Next.js development services", href: "/services/web-development/nextjs-development/" },
    },
    {
      question: "Can you fix an existing slow WordPress or WooCommerce site without rebuilding from scratch?",
      answer:
        "Often yes. We audit plugin overhead, database autoload bloat, render-blocking stylesheets, and unoptimized media to either clean up your current theme or recommend a staged migration when structural rot makes patching uneconomical.",
      link: { label: "See our Core Web Vitals speed service", href: "/services/web-development/website-performance/" },
    },
    {
      question: "Will our non-technical team be able to edit pages, blogs, and landing sections easily?",
      answer:
        "Yes. Every custom WordPress build ships with intuitive, locked-grid Gutenberg blocks so editors can publish new landing pages, update copy, and swap images cleanly without breaking typography or layout spacing.",
    },
    {
      question: "How do you configure technical SEO on custom WordPress sites?",
      answer:
        "We structure clean semantic templates, strict canonical rules, noindex hygiene on thin tag/archive pages, crisp XML sitemaps, and clean Schema.org JSON-LD without plugin conflicts.",
    },
    {
      question: "What is the typical timeline and pricing for a custom WordPress build?",
      answer:
        "Custom multi-page business WordPress builds typically launch in 3 to 5 weeks with fixed-scope transparent pricing, zero hidden retainers, and full hosting, domain, and repository ownership upon handoff.",
      link: { label: "View WordPress & website pricing tiers", href: "/pricing/" },
    },
  ],
  "landing-page-development": [
    {
      question: "Why hire a US landing page development agency instead of using drag-and-drop funnel builders?",
      answer:
        "Drag-and-drop funnel builders inject heavy third-party scripts that delay mobile rendering by 3 to 5 seconds, wasting paid clicks before the headline appears. Our hand-coded Next.js landing pages load under 1 second, lifting Google Ads Quality Scores and cutting cost per lead.",
      link: { label: "Pair landing pages with B2B CRO testing", href: "/services/digital-marketing/conversion-optimisation/" },
    },
    {
      question: "How do custom landing pages integrate with Google Ads, Meta CAPI, and TikTok Events API?",
      answer:
        "Every landing page ships with server-side conversion tracking, shared event_id deduplication, UTM parameter persistence, and instant CRM webhook routing (HubSpot, Salesforce, GoHighLevel, or email) so zero paid leads are lost to ad blockers.",
      link: { label: "Explore our paid advertising practice", href: "/services/digital-marketing/paid-advertising/" },
    },
    {
      question: "Do you write the conversion copy and wireframe the offer hierarchy too?",
      answer:
        "Yes. We structure every page using proven conversion architecture: message-matched hero headline aligned to your ad keyword, above-the-fold proof metrics, objection-handling Q&As, and low-friction multi-step or inline lead capture forms.",
    },
    {
      question: "How fast can Go Execution design, develop, and launch a new campaign landing page?",
      answer:
        "A dedicated single-offer campaign landing page typically goes from strategy brief to live, QA-tested, and tracked production URL within 5 to 10 business days.",
    },
    {
      question: "Can we run A/B split tests across headlines, offers, and form layouts after launch?",
      answer:
        "Yes. We build modular landing page components that make spinning up variant URLs or edge split tests effortless without layout flicker (CLS = 0).",
    },
    {
      question: "How much does a custom high-converting landing page cost?",
      answer:
        "Focused single-page conversion builds start at $499, while multi-variant paid-acquisition funnels with A/B test instrumentation and server-side CRM tracking are scoped upfront with clear milestone deliverables.",
      link: { label: "Check transparent landing page pricing", href: "/pricing/" },
    },
  ],
  "website-redesign": [
    {
      question: "What are the biggest website redesign mistakes destroying SEO during a relaunch?",
      answer:
        "The top SEO-destroying redesign mistakes are changing URL slugs without 1-hop 301 redirects, stripping high-ranking copy and H2 headings, accidentally leaving staging noindex tags live, breaking internal link architecture, and shipping slower client-side JavaScript templates.",
      link: { label: "Read our complete zero-loss redesign guide", href: "/how-to-redesign-a-website-without-losing-seo/" },
    },
    {
      question: "How do you redesign a website without losing existing Google rankings and organic traffic?",
      answer:
        "We export every indexed URL, backlink target, and Search Console query first, preserve top-performing page intent and heading hierarchies, map 100% of changed paths to permanent 301 redirects, validate SSR HTML in staging, and monitor Search Console crawl errors daily post-launch.",
    },
    {
      question: "How many hours and how long should we estimate for SEO during a site migration?",
      answer:
        "Small corporate sites (20–100 URLs) typically require 15 to 30 dedicated SEO migration hours across 2 to 4 weeks; enterprise or e-commerce migrations (1,000+ URLs) require 40 to 80+ hours covering crawl benchmarking, redirect QA, schema verification, and 30-day post-launch monitoring.",
      link: { label: "Explore our technical SEO audit capabilities", href: "/services/seo/technical-seo/" },
    },
    {
      question: "Should we switch from WordPress or Shopify Liquid to Next.js during a website redesign?",
      answer:
        "If slow mobile Core Web Vitals, plugin fragility, or rigid design constraints are capping your conversion rate, redesigning directly onto Next.js solves both visual authority and technical performance in a single migration window.",
      link: { label: "Explore Next.js engineering options", href: "/services/web-development/nextjs-development/" },
    },
    {
      question: "Will our redesigned website immediately convert more leads from existing traffic?",
      answer:
        "Yes. By combining cleaner visual hierarchy, sub-second mobile speed, prominent click-to-call and consultation CTAs, and buyer-intent Q&A blocks, redesigns routinely lift lead conversion rates even before new SEO rankings kick in.",
    },
    {
      question: "What happens if Google takes time to recrawl our redesigned URLs?",
      answer:
        "Upon launch we submit updated XML sitemaps, verify clean 200/301 status codes across all legacy URLs, inspect priority commercial pages in Search Console, and track impressions and rankings weekly until full stabilization.",
    },
  ],
  "website-performance": [
    {
      question: "Where can we find a Next.js agency to improve our marketing site's speed and Core Web Vitals?",
      answer:
        "Go Execution specializes in auditing and remediating Core Web Vitals on Next.js, React, and WordPress marketing websites—eliminating render-blocking CSS, optimizing AVIF/WebP responsive images and browser caching, and cutting JavaScript main-thread blocking so LCP stays under 2.0s and INP stays under 150ms.",
      link: { label: "Read the financial cost of poor Core Web Vitals & INP", href: "/cost-of-poor-core-web-vitals-inp/" },
    },
    {
      question: "Why did Interaction to Next Paint (INP) replace FID, and how do you fix slow INP?",
      answer:
        "Google replaced FID with INP to measure responsiveness across every tap, click, and form input during a user's full session. We fix slow INP by splitting heavy hydration bundles, deferring non-critical analytics and chat widgets, and simplifying complex DOM trees.",
    },
    {
      question: "How do you eliminate render-blocking CSS and third-party ad pixel slowdown?",
      answer:
        "We inline critical CSS in Next.js, self-host optimized fonts via next/font, load marketing pixels asynchronously or via server-side Conversions APIs, and enforce 1-year immutable browser caching headers on all first-party media.",
    },
    {
      question: "Why do image aspect ratio and oversized image errors hurt both speed and SEO audits?",
      answer:
        "Serving full-size desktop or full-page screenshots inside small mobile cards wastes megabytes of bandwidth, delays LCP, and triggers Cumulative Layout Shift (CLS). We generate exact aspect-ratio thumbnails, tune responsive sizes attributes, and serve AVIF/WebP formats.",
    },
    {
      question: "Will optimizing Core Web Vitals improve our Google organic rankings and Google Ads ROAS?",
      answer:
        "Yes. Passing all three Core Web Vitals (LCP <=2.5s, INP <=200ms, CLS <=0.1) strengthens Google's page-experience signals, lifts Landing Page Experience scores in Google Ads, and cuts mobile bounce rates immediately.",
      link: { label: "Request a Core Web Vitals diagnostic", href: "/contact/" },
    },
    {
      question: "How long does a full website speed and Core Web Vitals remediation sprint take?",
      answer:
        "Most performance remediation sprints complete in 1 to 2 weeks—delivering verifiable before-and-after PageSpeed Insights lab scores alongside 28-day Search Console CrUX field monitoring.",
    },
  ],
  "technical-seo": [
    {
      question: "What makes the best technical SEO agency for enterprise Next.js and JavaScript sites?",
      answer:
        "The best technical SEO agency for enterprise Next.js sites understands both Googlebot's rendering pipeline and modern React App Router code. Go Execution audits SSR vs. CSR hydration, eliminates client-side canonical conflicts, resolves crawl budget waste on parameterized URLs, and ships production pull requests directly.",
      link: { label: "Explore our Next.js development practice", href: "/services/web-development/nextjs-development/" },
    },
    {
      question: "How does a JavaScript crawlability consultant diagnose indexing issues on React or Next.js?",
      answer:
        "We compare raw SSR HTML against rendered DOM snapshots, inspect server crawl logs and Search Console 'Crawled – currently not indexed' buckets, verify that titles, canonicals, internal links, and JSON-LD exist in initial HTML, and fix non-200 soft errors.",
      link: { label: "Read our complete guide to technical SEO", href: "/what-is-technical-seo/" },
    },
    {
      question: "What is the best agency to work with for a mix of technical SEO and structured data optimization?",
      answer:
        "Go Execution builds connected Schema.org JSON-LD `@graph` architectures linking Organization, LocalBusiness, Service, Product, Article, and BreadcrumbList entities—strictly aligned with current Google Search Central guidelines and 100% visible HTML parity.",
    },
    {
      question: "Which enterprise SEO agencies have hands-on experience with large-scale technical SEO?",
      answer:
        "Large-scale technical SEO demands log-file analysis, faceted navigation canonicalization, XML sitemap sharding, hreflang governance, and zero-loss migration QA—all executed in-house by Go Execution's senior engineering and SEO pod without delegating to junior checklists.",
      link: { label: "See our enterprise SEO comparison guide", href: "/best-enterprise-seo-agencies-comparison/" },
    },
    {
      question: "How do you fix keyword cannibalization across service hubs, industry pages, and blog posts?",
      answer:
        "We map Google Search Console query-to-URL overlap, enforce a strict 1-query-cluster-to-1-canonical-page taxonomy, differentiate title/H1 search intent, and align internal anchor text so authority consolidates upward onto commercial money pages.",
    },
    {
      question: "How does technical SEO prepare our website for Google AI Overviews and AI search crawlers?",
      answer:
        "Because AI crawlers like GPTBot, OAI-SearchBot, ClaudeBot, and PerplexityBot do not reliably execute heavy JavaScript, clean SSR HTML, proper robots.txt crawler access, fast TTFB, and answer-first heading structures are the foundation of AI search visibility.",
    },
  ],
  "local-seo": [
    {
      question: "How do local SEO services help Dallas businesses, real estate teams, and CPA firms win Google Maps?",
      answer:
        "Local pack rankings are driven by Google Business Profile primary category alignment, localized service hubs, consistent NAP citations across Google, Apple Maps, and Bing Places, steady 18-day review velocity, and localized Q&A seeding that feeds Google Maps and 'Ask Maps' AI answers.",
      link: { label: "Explore Real Estate local SEO playbooks", href: "/industries/real-estate/" },
    },
    {
      question: "Do you offer specialized local SEO services for CPA, accounting, and tax firms?",
      answer:
        "Yes. We build high-trust local search footprints for accounting, CPA, bookkeeping, and tax advisory firms—optimizing practice-specific city pages, GBP categories, client review funnels, and local authority citations so firms capture high-value business retainers year-round.",
      link: { label: "View Professional Services & CPA SEO", href: "/industries/professional-services/" },
    },
    {
      question: "Why is Bing Places and Apple Maps optimization now critical alongside Google Business Profile?",
      answer:
        "ChatGPT and Microsoft Copilot do not pull directly from Google Business Profile—they rely heavily on Bing Places, Yelp, BBB, and consistent web NAP signals. Optimizing all three ecosystems captures both Google Map Pack and AI-assisted local buyer recommendations.",
    },
    {
      question: "How do you scale multi-location local SEO without triggering Google doorway-page penalties?",
      answer:
        "Every city or branch page is engineered with >60% unique, non-swappable local content—real regional context, localized FAQs, branch-specific LocalBusiness JSON-LD with exact 5-decimal geo coordinates, and dedicated embedded maps.",
      link: { label: "Read our multi-location franchise local SEO guide", href: "/local-seo-for-franchises-multi-location/" },
    },
    {
      question: "How fast can local SEO move a service business into the Google Local 3-Pack?",
      answer:
        "GBP category fixes, NAP cleanup, and on-page local relevance often show movement within 30 to 60 days, while competitive metro 3-Pack dominance (such as Dallas, Austin, Los Angeles, or San Antonio) typically solidifies over 3 to 6 months.",
    },
    {
      question: "How do you track phone calls and direction requests from local search?",
      answer:
        "We instrument clickable tel: links, GBP UTM parameters, GA4 phone-click events, and call attribution so you see exact call volume and consultation inquiries coming from Google Maps versus organic local listings.",
    },
  ],
  "ecommerce-seo": [
    {
      question: "What makes the best e-commerce SEO services for fashion stores and high-SKU catalogs?",
      answer:
        "Fashion and high-SKU e-commerce SEO requires strict faceted-filter canonicalization (size, color, price parameters), collection-page buyer copy, seasonal out-of-stock URL preservation, Product/Offer/Review schema, and fast mobile collection speeds so search crawlers index money pages instead of duplicate filter URLs.",
      link: { label: "Explore Fashion & Apparel SEO solutions", href: "/industries/fashion/" },
    },
    {
      question: "Who can fix technical SEO issues on a Next.js, headless Shopify, or BigCommerce store?",
      answer:
        "Go Execution unites Next.js frontend engineers and e-commerce SEO specialists to resolve client-side rendering gaps, duplicate collection canonicals, slow mobile image LCP, and broken pagination directly in your production storefront repository.",
      link: { label: "Explore headless Next.js e-commerce development", href: "/services/web-development/ecommerce-development/" },
    },
    {
      question: "How should fashion and retail stores handle sold-out or seasonal product URLs for SEO?",
      answer:
        "Never bulk-404 seasonal products with backlinks or search equity. Keep temporarily out-of-stock SKUs live with back-in-stock alerts and related items, and 301-redirect permanently discontinued products to the closest replacement SKU or parent collection.",
    },
    {
      question: "How do collection pages outrank marketplaces like Amazon and Macy's on commercial terms?",
      answer:
        "Winning collection pages target high-intent niche modifiers (fabric, fit, occasion, sustainability), feature concise answer-first buying guides below the product grid, use clean internal breadcrumb silos, and load significantly faster on mobile devices.",
    },
    {
      question: "Does e-commerce SEO include Google Merchant Center and structured Product schema?",
      answer:
        "Yes. We validate Product, Offer, AggregateRating, and ReturnPolicy JSON-LD matching live price and availability so stores qualify for rich organic shopping listings and Google Shopping free-listing visibility.",
    },
    {
      question: "How do you measure e-commerce SEO success beyond raw organic traffic?",
      answer:
        "We track non-branded collection and product rankings, organic checkout revenue, average order value, and assisted conversions inside GA4 and Search Console—focusing strictly on net-new organic sales.",
      link: { label: "Compare e-commerce SEO package pricing", href: "/pricing/" },
    },
  ],
  "small-business-seo": [
    {
      question: "How long does SEO take to set up and show real traffic changes for a small business?",
      answer:
        "Initial technical setup—Search Console hygiene, Google Business Profile optimization, on-page title/H1 alignment, and core service page updates—completes within the first 2 to 4 weeks. Measurable ranking gains and inbound leads typically build across months 2 to 5 and compound thereafter.",
      link: { label: "Read our realistic new website SEO timeline", href: "/how-long-does-seo-take-for-new-website/" },
    },
    {
      question: "What are the best SEO and Next.js agencies for small and midsize companies?",
      answer:
        "Small and midsize companies get the highest ROI from an agency that avoids bloated enterprise retainers while still delivering clean technical code, local search dominance, and direct senior communication—exact principles Go Execution was built around.",
      link: { label: "Explore transparent SMB SEO packages", href: "/pricing/" },
    },
    {
      question: "Why is my small business website not ranking on Google even though it looks modern?",
      answer:
        "Common invisible blockers include slow template themes, missing or duplicate title tags, weak local relevance, thin service pages without buyer Q&As, or crawl/canonical misconfigurations. A technical diagnostic quickly pinpoints what is holding your domain back.",
      link: { label: "Read our Google ranking diagnostic guide", href: "/why-is-my-website-not-ranking-on-google/" },
    },
    {
      question: "What is included in Go Execution's monthly small business SEO retainers?",
      answer:
        "Our monthly SMB SEO packages include high-intent keyword research, full technical and Core Web Vitals audits, on-page and internal-link optimization, Google Business Profile tuning, quality backlink acquisition, and clear monthly ranking and lead reports.",
    },
    {
      question: "Do small businesses need separate pages for every core service they offer?",
      answer:
        "Yes. Dedicated service pages are the #1 local organic ranking factor—allowing each core offering to rank independently for exact buyer queries instead of cramming ten services onto one generic homepage.",
    },
    {
      question: "Can we combine small business SEO with Google Ads for immediate leads while rankings build?",
      answer:
        "Yes. Pairing targeted Google Ads with foundational SEO delivers immediate phone calls and form leads in week one while organic rankings mature into a lower-cost long-term acquisition channel.",
      link: { label: "Explore paid search management", href: "/services/digital-marketing/paid-advertising/" },
    },
  ],
};
