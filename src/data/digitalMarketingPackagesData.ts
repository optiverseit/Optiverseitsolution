export type DMPackageCategory = "combined" | "management" | "marketing";

export interface DMPackage {
  id: string;
  category: DMPackageCategory;
  name: string;
  badge?: string;
  price: string;
  billingCycle: string;
  tagline: string;
  bestFor: string;
  adSpendNote?: string;
  isPopular?: boolean;
  includesGbp: boolean;
  highlights: string[];
  deliverables: string[];
}

export interface CompetitorGap {
  dimension: string;
  typicalNepalAgencies: string;
  optiverseAdvantage: string;
}

export interface GbpPillar {
  title: string;
  metric: string;
  description: string;
  deliverables: string[];
}

/**
 * 1. THREE CUSTOMIZED COMBINED PACKAGES (Management + Marketing + Advertising + GBP)
 * Benchmarked against 15-20 digital marketing & SMM agencies in Nepal to deliver maximum ROI at the same budget.
 */
export const combinedMarketingPackages: DMPackage[] = [
  {
    id: "dm-growth-accelerator",
    category: "combined",
    name: "Customized Starter",
    badge: "Starter Suite",
    price: "Rs. 28,999/-",
    billingCycle: "Monthly",
    tagline:
      "Complete Social Media Management, Meta Paid Ads, Reels, Meta Pixel tracking, and Google Business Profile in one high-value package.",
    bestFor:
      "Local businesses, clinics, cafés, boutiques, and consultancies ready to turn followers and local searches into daily inquiries.",
    adSpendNote:
      "Flexible ad budget: start from $5/day or 1-week campaign bursts, billed transparently to your own ad account.",
    includesGbp: true,
    highlights: [
      "Management + Paid Ads + Reels + GBP Unified",
      "12–14 Custom Posts, Carousels + 3–4 Reels",
      "Meta Pixel, WhatsApp Lead Routing & GBP QR Kit",
      "100% Client-Owned Ad Account & Monthly ROI Report",
    ],
    deliverables: [
      "Full Handling of Facebook, Instagram, LinkedIn & TikTok cross-posting",
      "12–14 Custom Branded Posts, Carousels & Festival Creatives/month",
      "3–4 High-Retention Reels (Scripting, Shoot/Edit) per month",
      "Structured Content Calendar + Bilingual (EN/NP) Copy & Hashtag Research",
      "Meta Ads Campaign (Lead Gen, Message Funnel & Brand Awareness)",
      "Meta Pixel Setup + WhatsApp Business Auto-Reply & Lead Routing",
      "Google Business Profile (GBP) Optimization + 2 Weekly Map Updates + Review QR Kit",
      "Competitor Ad Library Benchmark & Monthly CPL/ROI Report",
    ],
  },
  {
    id: "dm-dominance-pro",
    category: "combined",
    name: "Customized Growth",
    badge: "Most Popular",
    price: "Rs. 49,999/-",
    billingCycle: "Monthly",
    tagline:
      "Full-funnel social media, studio/on-site Reels production, multi-platform Meta + TikTok/Google ads, WhatsApp CRM & GBP growth engine.",
    bestFor:
      "Growing brands, travel/trekking agencies, hotels, hospitals, schools, and e-commerce stores scaling leads across Nepal.",
    adSpendNote:
      "Flexible ad budget (recommended $10–$25/day or targeted campaign bursts), 100% client-controlled across FB, IG & Google/TikTok.",
    isPopular: true,
    includesGbp: true,
    highlights: [
      "Omnichannel Management + Cold & Retargeting Ads",
      "18–20 Posts & Carousels + 5–6 Studio Reels",
      "4–6 A/B Ad Hooks + Google Search/TikTok Starter Ads",
      "Full GBP Growth Engine + 20-Competitor Audit",
    ],
    deliverables: [
      "Omnichannel Management (Facebook, Instagram, LinkedIn & TikTok)",
      "18–20 Custom Design Posts, Carousels & Seasonal/Festival Campaigns",
      "5–6 Professional Reels/Videos (Scripting, On-Site/Studio Shoot & DaVinci Edit)",
      "Full-Funnel Meta Ads (Cold Prospecting + Custom Audience Retargeting)",
      "Google Search / TikTok Starter Ad Campaign Management",
      "4–6 A/B Ad Creative Variations/month to Lower Cost-Per-Lead",
      "Google Business Profile (GBP) Growth Engine: Weekly Posts, Geo-Tagged Media & Review QR Kit",
      "WhatsApp/CRM Lead Routing + 20-Competitor Benchmark & Bi-Weekly Strategy Calls",
    ],
  },
  {
    id: "dm-enterprise-scale",
    category: "combined",
    name: "Customized Premium",
    badge: "Enterprise Suite",
    price: "Rs. 79,999/-",
    billingCycle: "Monthly",
    tagline:
      "Complete digital dominance combining daily creative production, multi-channel PPC (Meta + Google + TikTok), CRO & multi-location GBP.",
    bestFor:
      "Established enterprises, hotel chains, multi-branch clinics, real estate, and high-volume e-commerce brands dominating Nepal.",
    adSpendNote:
      "Flexible multi-platform ad budget ($30+/day recommended) with server-side CAPI & ROAS attribution.",
    includesGbp: true,
    highlights: [
      "Daily Social Presence + 8–10 Commercial & AI Reels",
      "Meta + Google Search/Display + TikTok Ads Management",
      "Server-Side CAPI, GTM & Landing Page CRO Included",
      "Priority Multi-Location GBP & Weekly Executive Calls",
    ],
    deliverables: [
      "End-to-End Management across FB, IG, LinkedIn, TikTok & YouTube Shorts",
      "26–30 Custom Graphics, Multi-Slide Carousels & Campaign Visuals/month",
      "8–10 Commercial Videos / Studio Reels / AI Presenter Ads/month",
      "Multi-Platform Performance Ads (Meta, Google Search/Display & TikTok Ads)",
      "Server-Side Meta CAPI + Google Tag Manager + Lookalike Audience Scaling",
      "Multi-Location Google Business Profile (GBP) Management & Reputation Engine",
      "Landing Page Conversion Rate Optimization (CRO) & Lead Funnel Audit",
      "Dedicated Strategist + Weekly Executive Reviews & Competitor Ad Tracking",
    ],
  },
];

/**
 * 2. SOCIAL MEDIA MANAGEMENT PACKAGES (Same Budgets, Upgraded Deliverables vs 15-20 Competitors)
 */
export const socialMediaManagementPackages: DMPackage[] = [
  {
    id: "smm-starter",
    category: "management",
    name: "Starter Management Package",
    badge: "Best Value Starter",
    price: "Rs. 15,000/-",
    billingCycle: "Monthly",
    tagline:
      "Consistent, high-trust social presence across Facebook, Instagram, LinkedIn & TikTok cross-posting with bio, CTA & GBP optimization.",
    bestFor: "New businesses, solo founders, and local shops wanting agency-grade consistency on a starter budget.",
    includesGbp: true,
    highlights: [
      "Complete Bio, CTA & Page Optimization",
      "10–12 Custom Posts & Carousels/month",
      "2 Reels Edit + Festival Posts Included",
      "GBP NAP Alignment & Monthly Insights Report",
    ],
    deliverables: [
      "Complete Account Setup, Bio, CTA & Vanity URL Optimization (FB, IG, LinkedIn)",
      "Handling of Social Media (Facebook, Instagram, LinkedIn + TikTok cross-posting)",
      "10 – 12 custom branded posts & carousels per month",
      "2 reels edit per month (from client footage or stock/motion graphics)",
      "All major Nepali Festivals & occasion posts included",
      "Bilingual (EN/NP) captions, hashtags & competitor trend research",
      "Scheduled publishing at peak Nepal engagement hours",
      "Google Business Profile (GBP) NAP consistency & basic optimization",
      "Monthly reach, engagement & follower growth report",
    ],
  },
  {
    id: "smm-standard",
    category: "management",
    name: "Standard Management Package",
    badge: "Most Popular SMM",
    price: "Rs. 30,000/-",
    billingCycle: "Monthly",
    tagline:
      "Active content + compulsory on-site/studio Reels shooting, WhatsApp/Messenger auto-reply setup & weekly GBP sync.",
    bestFor: "Growing SMEs, cafés, clinics, consultancies, and retail brands wanting regular reels and shooting.",
    isPopular: true,
    includesGbp: true,
    highlights: [
      "12–14 Custom Posts & Carousels/month",
      "2 Compulsory Reels (Shoot + DaVinci Edit)",
      "2–3 Extra Reels Edit on Demand",
      "Messenger/WhatsApp Auto-Reply + GBP Weekly Sync",
    ],
    deliverables: [
      "Handling of Social Media (Facebook, Instagram, LinkedIn & TikTok)",
      "12 – 14 custom posts & carousels per month",
      "2 reels / short videos compulsory (scripting, shooting & professional edit)",
      "Video / Reels Shooting included (on-site in Valley or studio)",
      "2 – 3 extra reels edit per month (on customer demand)",
      "Festivals posts + Profile Highlight & aesthetic grid optimization",
      "Messenger & WhatsApp Business greeting + FAQ quick-reply setup",
      "Hashtags, trending audio & content research + Scheduled posting",
      "Google Business Profile (GBP) weekly photo & update sync",
      "Monthly performance & competitor benchmark report",
    ],
  },
  {
    id: "smm-premium",
    category: "management",
    name: "Premium Management Package",
    badge: "Full Content Engine",
    price: "Rs. 45,000/-",
    billingCycle: "Monthly",
    tagline:
      "High-frequency publishing with Content Calendar, 4 compulsory studio/on-site Reels, active community moderation & GBP review kit.",
    bestFor: "Established brands, hotels, travel agencies, and schools needing daily-feel presence + multi-reel production.",
    includesGbp: true,
    highlights: [
      "18–22 Custom Posts, Infographics & Carousels",
      "4 Compulsory Reels (Shoot + Edit) + 2–3 Extra",
      "Active Inbox/Comment Moderation & Calendar",
      "Full GBP Posting & Google Review QR Kit",
    ],
    deliverables: [
      "Full Handling of Facebook, Instagram, LinkedIn & TikTok",
      "18 – 22 custom posts, infographics & multi-slide carousels per month",
      "4 reels / videos compulsory (scripting, shooting & DaVinci Resolve edit)",
      "2 – 3 extra reels edit per month (on customer demand)",
      "All Festivals & seasonal campaign creatives included",
      "Dedicated Monthly Content Calendar with approval workflow",
      "Active comment & DM community moderation + WhatsApp routing",
      "Hashtags, keyword-rich captions & competitor trend research",
      "Google Business Profile (GBP) weekly posts, Q&A & Review QR Kit",
      "Monthly performance, top-content & growth strategy report",
    ],
  },
  {
    id: "smm-custom",
    category: "management",
    name: "Custom Social Media Management",
    badge: "Tailored Scope",
    price: "After Budgeting/-",
    billingCycle: "Monthly",
    tagline:
      "Bespoke social media management scope, multi-brand calendars, creator shoots, and dedicated support.",
    bestFor: "Multi-branch enterprises, franchises, and specialized campaigns needing custom volume & SLAs.",
    includesGbp: true,
    highlights: [
      "Custom Post & Reels Shooting Volume",
      "Multi-Platform & Multi-Branch Support",
      "Custom GBP & Reputation Workflows",
      "Flexible Monthly Budgeting",
    ],
    deliverables: [
      "Discuss and budget custom package based on features, platforms, and support",
      "Custom post, carousel, and video production quotas",
      "Dedicated community management & inbox SLA",
      "Multi-location Google Business Profile (GBP) management",
    ],
  },
];

/**
 * 3. MARKETING & ADVERTISEMENT PACKAGES (Same Budgets, Upgraded Deliverables vs 15-20 Competitors)
 */
export const marketingAdPackages: DMPackage[] = [
  {
    id: "ads-basic",
    category: "marketing",
    name: "Marketing & Advertisement Basic",
    badge: "Entry Ads Plan",
    price: "Rs. 14,000/-",
    billingCycle: "Monthly",
    tagline:
      "Targeted Meta Ads, Meta Pixel check, 3–4 custom ad creatives, bilingual ad copy & GBP audit to capture paid leads fast.",
    bestFor: "Small businesses testing Meta Lead/Message ads with controlled weekly boost budgets.",
    adSpendNote: "Includes Boost $5/day for 1 week (Facebook / Instagram Optional).",
    includesGbp: true,
    highlights: [
      "Meta Ads + Meta Pixel & Conversion Check",
      "Boost $5/day for 1 Week (FB/IG Optional)",
      "3–4 Custom Ad Designs + EN/NP Ad Copy",
      "WhatsApp Click-to-Chat + GBP Audit",
    ],
    deliverables: [
      "Handling of Social Media (Facebook, Instagram and LinkedIn)",
      "Company Ads account initially (transparent ad spend reporting)",
      "Boost $5 per day for 1 week (Facebook / Instagram Optional)",
      "Graphics Design + Custom Design (3 – 4 conversion-focused ad concepts)",
      "Bilingual (English & Nepali) persuasive ad copywriting & hooks",
      "Meta Pixel / WhatsApp Click-to-Chat lead funnel setup",
      "Lead Generation, Message orientation & Brand Promotion",
      "Scheduling, publishing & Targeted Audience segmentation",
      "Google Business Profile (GBP) local visibility & keyword audit",
      "Monthly performance & Cost-Per-Lead (CPL) report",
    ],
  },
  {
    id: "ads-special",
    category: "marketing",
    name: "Marketing & Advertisement Special",
    badge: "Graphics + Ads Focus",
    price: "Rs. 24,999/-",
    billingCycle: "Monthly",
    tagline:
      "High-intent lead generation & retargeting with 4–6 custom ad creatives, dual FB + IG boosting, Competitor Ad Spy & GBP sync.",
    bestFor: "Service businesses wanting focused graphic & carousel ad campaigns with retargeting.",
    adSpendNote: "Boost $9/day for 1 week (FB/IG Optional) or $9/day for 1 week (FB + IG Both Included).",
    includesGbp: true,
    highlights: [
      "Boost $9/day (FB + IG Both Included option)",
      "4–6 Custom Ad Creatives + Retargeting Setup",
      "Competitor Ad Spy + WhatsApp Auto-Reply",
      "Client Ad Account Transition after 2 Months",
    ],
    deliverables: [
      "Company Ads account initially; after 2 months customer Ads Account serviced by company",
      "Boost $9 per day for 1 week (Facebook / Instagram Optional)",
      "Boost $9 per day for 1 week (Facebook / Instagram Both Included)",
      "4 – 6 Custom Ad Graphics & Carousel Creatives (No reel or short video)",
      "Meta Pixel + Warm Audience Retargeting setup (stop losing window-shoppers)",
      "Lead Generation / Message orientation / Brand Promotion & Advertisement",
      "WhatsApp Business auto-reply & instant lead capture setup",
      "Competitor Ad Library Market Analysis & GBP Local Alignment",
      "Monthly performance & Cost-Per-Lead (CPL) report",
    ],
  },
  {
    id: "ads-standard",
    category: "marketing",
    name: "Marketing & Advertisement Standard",
    badge: "Most Popular Ads",
    price: "Rs. 32,000/-",
    billingCycle: "Monthly",
    tagline:
      "Scalable Meta Ads with $20/day optional or $10/day dual FB+IG boost, 1–2 Ad Reels, retargeting funnel & GBP weekly boost.",
    bestFor: "Businesses scaling weekly lead volume with competitor analysis, retargeting & short-form video ads.",
    adSpendNote: "Boost $20/day for 1 week (Optional) or $10/day for 1 week (FB & IG Both Included).",
    isPopular: true,
    includesGbp: true,
    highlights: [
      "Boost $20/day (1 Platform) or $10/day (FB + IG)",
      "4–6 Custom Ad Designs + 1–2 Ad Reels Shoot/Edit",
      "Meta Pixel + Retargeting Funnel + Lead Routing",
      "20-Competitor Analysis + GBP Weekly Boost",
    ],
    deliverables: [
      "Handling of Social Media (Facebook, Instagram and LinkedIn)",
      "Company Ads account initially, later customer Ads Account serviced by company",
      "Boost $20 per day for 1 week (Facebook / Instagram Optional)",
      "Boost $10 per day for 1 week (Facebook / Instagram Both Included)",
      "4 – 6 Custom Ad Designs + A/B hook copywriting",
      "1 – 2 Reels or short video shoots for Ads (scripting, shoot & edit)",
      "Meta Pixel + Warm Retargeting Funnel + WhatsApp/Lead Form CRM routing",
      "Lead Generation, Message orientation & Brand Promotion",
      "Meta Ads Campaign (Facebook, Instagram) + Targeted Audience scaling",
      "Competitor Market Analysis + GBP weekly local keyword update",
      "Monthly performance, CPL & conversion breakdown report",
    ],
  },
  {
    id: "ads-premium",
    category: "marketing",
    name: "Marketing & Advertisement Premium",
    badge: "High-Budget Scale",
    price: "Rs. 50,000/-",
    billingCycle: "Monthly",
    tagline:
      "Aggressive Meta + Google Search starter domination with $40/day optional or $20/day dual FB+IG boost, 2 Ad Reels & CAPI tracking.",
    bestFor: "High-ticket brands, real estate, education consultancies, and travel operators capturing market share.",
    adSpendNote: "Boost $40/day for 1 week (Optional) or $20/day for 1 week (FB & IG Both Included).",
    includesGbp: true,
    highlights: [
      "Boost $40/day (1 Platform) or $20/day (FB + IG)",
      "6–8 Ad Creatives + 2 Video Ad Reels Shoot/Edit",
      "Meta Pixel + CAPI + Lookalike + Google Ads Setup",
      "Deep Competitor Intelligence + GBP Authority",
    ],
    deliverables: [
      "Handling of Social Media (Facebook, Instagram and LinkedIn)",
      "Company Ads account initially, later customer Ads Account serviced by company",
      "Boost $40 per day for 1 week (Facebook / Instagram Optional)",
      "Boost $20 per day for 1 week (Facebook / Instagram Both Included)",
      "6 – 8 Custom Ad Designs & Carousel Variations (A/B tested)",
      "2 Reels or short video shoots for Ads (scripting, shoot & DaVinci edit)",
      "Meta Pixel + Conversion API (CAPI) + Lookalike Audience scaling",
      "Google Search Ads starter campaign setup for high-intent buyers",
      "Lead Generation, Message orientation & Full-Funnel Retargeting",
      "Deep Targeted Competitor Analysis + GBP local visibility boost",
      "Bi-weekly optimization check-ins + Monthly ROI/CPL report",
    ],
  },
  {
    id: "ads-low-budget",
    category: "marketing",
    name: "Low Budget Advertisement Plan",
    badge: "Pay-As-You-Go",
    price: "Rs. 1,000/-",
    billingCycle: "Service Charge + Extras",
    tagline:
      "Micro-budget ad management with free campaign objective & WhatsApp routing check, plus transparent per-item creative rates.",
    bestFor: "Startups and local vendors running occasional promotional boosts up to $15/month.",
    adSpendNote: "Boost maximum $15 per month. Extra creative services billed transparently per item.",
    includesGbp: false,
    highlights: [
      "Rs. 1,000/- Ads Service Charge",
      "Boost Maximum $15/month + Free Audience Check",
      "Graphics Design: Rs. 300 – 900/-",
      "Reel Shoot & Edit: Rs. 1,100 – 10,000/-",
    ],
    deliverables: [
      "Boost maximum $15 per month",
      "Message or Promotional Advertisement setup with WhatsApp click-to-chat routing",
      "Complimentary target audience & location pin check",
      "On-demand Graphics Design (Rs. 300 – 900/- per creative)",
      "1 minute or less Reel shoot & edit by company (Rs. 1,100 – 3,000/-)",
      "1 minute or above Short Video shoot & edit by company (Rs. 3,500 – 10,000/-)",
      "Basic end-of-campaign reach & message summary",
    ],
  },
];

/**
 * 15-20 Competitor Nepal Agency Benchmark Analysis
 * Why Optiverse outperforms standard Kathmandu/Lalitpur agencies at the exact same budget.
 */
export const competitorBenchmarks: CompetitorGap[] = [
  {
    dimension: "Package Value & Budget",
    typicalNepalAgencies: "Give only 4–6 basic posts or sell Management and Paid Ads separately with double retainers.",
    optiverseAdvantage: "Deliver 2× more posts, carousels, Reels, Pixel tracking & GBP at the exact same or lower budget.",
  },
  {
    dimension: "Google Business Profile (GBP)",
    typicalNepalAgencies: "Completely ignored or billed Rs. 10,000+ extra, losing Google Maps 'near me' buyers.",
    optiverseAdvantage: "GBP Setup, weekly Map updates, geo-tagged photos & Review QR Kit built into our packages.",
  },
  {
    dimension: "Ad Account Ownership & Transparency",
    typicalNepalAgencies: "Run ads only from agency accounts, hiding real CPC/CPL and locking clients out of data.",
    optiverseAdvantage: "100% transparent ad spend with structured transition to your own verified Ad Account.",
  },
  {
    dimension: "Reels & Video Production",
    typicalNepalAgencies: "Deliver only static Canva templates or charge Rs. 8,000–15,000 extra per basic reel.",
    optiverseAdvantage: "In-house scripting, on-site/studio shooting & DaVinci editing included in core plans.",
  },
  {
    dimension: "Conversion, Pixel & WhatsApp Routing",
    typicalNepalAgencies: "Click 'Boost Post' with zero Meta Pixel, CAPI, retargeting, or WhatsApp auto-replies.",
    optiverseAdvantage: "Meta Pixel, retargeting funnels, WhatsApp Business auto-replies & A/B creative testing.",
  },
  {
    dimension: "Reporting & ROI Proof",
    typicalNepalAgencies: "Send vanity reach/like screenshots at month-end.",
    optiverseAdvantage: "Actionable Cost-Per-Lead (CPL), competitor ad benchmarking & real inquiry-focused reporting.",
  },
];

/**
 * Dedicated Google Business Profile (GBP) Section Data
 */
export const gbpImportanceStats = [
  {
    value: "46%",
    label: "Local Search Intent",
    detail: "Nearly half of all Google searches are from buyers looking for local businesses in Lalitpur, Kathmandu & Nepal.",
  },
  {
    value: "3-Pack",
    label: "Top Map Visibility",
    detail: "Verified & optimized GBP profiles appear in Google's top 3 Map results above organic websites.",
  },
  {
    value: "0 NPR",
    label: "Organic Calls & Visits",
    detail: "Every phone call, WhatsApp tap, and Google Maps direction from GBP costs zero ad spend.",
  },
  {
    value: "5.2×",
    label: "Higher Buyer Trust",
    detail: "Customers are over 5× more likely to visit or message businesses with verified hours, photos & real reviews.",
  },
];

export const gbpOptimizationPillars: GbpPillar[] = [
  {
    title: "Google Maps 3-Pack Ranking",
    metric: "Lalitpur • Kathmandu • Bhaktapur",
    description:
      "We structure your primary & secondary GBP categories, service catalog, and local keywords so your business ranks when customers search 'near me'.",
    deliverables: [
      "Primary & secondary category optimization",
      "Service menu & product catalog setup",
      "Exact NAP (Name, Address, Phone) sync with your website",
    ],
  },
  {
    title: "Weekly GBP Posts & Geo-Tagged Media",
    metric: "Active Profile Signals",
    description:
      "Google rewards active profiles. We publish weekly offers, updates, and geo-tagged office/product photos that keep you ahead of dormant competitors.",
    deliverables: [
      "Weekly GBP promotional & service updates",
      "High-res team, office & product photo uploads",
      "Q&A seeding with high-intent customer questions",
    ],
  },
  {
    title: "Review Engine & Trust Signals",
    metric: "Conversion Multiplier",
    description:
      "Turn happy clients into 5-star Google reviews using custom QR codes & WhatsApp follow-up links, building unbeatable social proof.",
    deliverables: [
      "One-tap Google Review link & QR standee kit",
      "Keyword-rich review response templates",
      "UTM tracking to measure exact GBP calls & website clicks",
    ],
  },
];
