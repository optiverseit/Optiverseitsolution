import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Megaphone,
  Share2,
  SlidersHorizontal,
  Check,
  MapPin,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Layers,
} from "lucide-react";
import SEOHead from "../components/seo/SEOHead";
import Footer from "../components/hero/Footer";
import DMInquiryModal from "../components/digital-marketing/DMInquiryModal";
import {
  combinedMarketingPackages,
  socialMediaManagementPackages,
  marketingAdPackages,
  competitorBenchmarks,
  gbpImportanceStats,
  gbpOptimizationPillars,
  type DMPackage,
  type DMPackageCategory,
} from "../data/digitalMarketingPackagesData";
import { BUSINESS_ENTITY } from "../data/businessEntity";
import DigitalMarketingHeroVisual from "../components/digital-marketing/DigitalMarketingHeroVisual";

export default function DigitalMarketingPage() {
  const [activeTab, setActiveTab] = useState<DMPackageCategory | "all">("marketing");
  const [selectedPkg, setSelectedPkg] = useState<DMPackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGbpAudit, setIsGbpAudit] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const allPackages: DMPackage[] = [
    ...marketingAdPackages,
    ...socialMediaManagementPackages,
    ...combinedMarketingPackages,
  ];

  const displayedPackages =
    activeTab === "all"
      ? allPackages
      : activeTab === "combined"
        ? combinedMarketingPackages
        : activeTab === "management"
          ? socialMediaManagementPackages
          : marketingAdPackages;

  const openPackageModal = (pkg: DMPackage) => {
    setSelectedPkg(pkg);
    setIsGbpAudit(false);
    setIsModalOpen(true);
  };

  const openAuditModal = () => {
    setSelectedPkg(null);
    setIsGbpAudit(true);
    setIsModalOpen(true);
  };

  const faqs = [
    {
      q: "What is the difference between Social Media Management, Marketing & Ads, and the 3 Combined Packages?",
      a: "Social Media Management (Rs. 15,000–45,000/mo) focuses on content creation, reels shooting, scheduling, and organic brand presence. Marketing & Advertisement packages (Rs. 14,000–50,000/mo) focus on Meta Ads, lead generation, and paid boosting. Our 3 Combined Packages (Rs. 28,999, Rs. 49,999, and Rs. 79,999/mo) unify Management + Paid Advertising + Google Business Profile (GBP) + Conversion Tracking under one roof, saving 20–30% compared to hiring separately.",
    },
    {
      q: "Why do you include Google Business Profile (GBP) in your marketing packages?",
      a: "46% of Google searches have local intent. While most Nepali agencies only post on Facebook/Instagram, an optimized Google Business Profile puts your business in the Google Maps 3-Pack for 'near me' and Lalitpur/Kathmandu/Bhaktapur searches—driving high-intent phone calls, WhatsApp leads, and store visits with zero ad spend.",
    },
    {
      q: "Who owns the Meta / Google Ad Account and ad spend?",
      a: "Unlike agencies that lock clients out, we onboard cleanly on our verified agency setup if needed and transition seamlessly to your own client-owned Ad Account—giving you 100% ownership of your Meta Pixel data, audiences, and billing transparency.",
    },
    {
      q: "Do you shoot and edit Reels on-site in Lalitpur, Kathmandu, and Bhaktapur?",
      a: "Yes! Our Standard & Premium Management plans and our Dominance Pro & Enterprise Scale combined plans include video/reels shooting and professional DaVinci Resolve editing tailored to Nepali audience hooks.",
    },
  ];

  return (
    <>
      <SEOHead
        title="Digital Marketing, Social Media & GBP Packages in Lalitpur, Kathmandu, Bhaktapur & Nepal | Optiverse"
        description="Complete Social Media Management, Meta & Google Paid Ads, and Google Business Profile (GBP) packages in Lalitpur, Kathmandu, Bhaktapur & Nepal. Engineered to outperform 15+ local agencies with real ROI & lead generation."
        keywords="digital marketing Nepal, social media management Lalitpur Kathmandu Bhaktapur, Meta ads agency Nepal, Google Business Profile optimization Nepal, Facebook Instagram marketing packages Nepal, Optiverse IT Solution"
        canonicalPath="/services/digital-marketing"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${BUSINESS_ENTITY.url}/services/digital-marketing#webpage`,
            "url": `${BUSINESS_ENTITY.url}/services/digital-marketing`,
            "name": "Digital Marketing, Social Media & GBP Packages — Optiverse IT Solution",
            "isPartOf": { "@id": `${BUSINESS_ENTITY.url}/#website` },
            "mainEntity": {
              "@type": "OfferCatalog",
              "name": "Digital Marketing, SMM & Advertising Packages Nepal",
              "itemListElement": allPackages.map((pkg, idx) => ({
                "@type": "Offer",
                "position": idx + 1,
                "name": pkg.name,
                "description": pkg.tagline,
                "priceCurrency": "NPR",
                "seller": { "@id": `${BUSINESS_ENTITY.url}/#business` },
              })),
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map((f) => ({
              "@type": "Question",
              "name": f.q,
              "acceptedAnswer": { "@type": "Answer", "text": f.a },
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BUSINESS_ENTITY.url}/` },
              { "@type": "ListItem", "position": 2, "name": "Digital Marketing & SMM", "item": `${BUSINESS_ENTITY.url}/services/digital-marketing` },
            ],
          },
        ]}
      />

      {/* ══════════════ HERO SECTION ══════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071633] via-[#0b2347] to-[#0d3b2e] pt-16 pb-14 sm:pt-20 sm:pb-16 px-4 sm:px-6 lg:px-8 text-white border-b-4 border-[#f59e0b]">
        <div
          className="pointer-events-none absolute -top-28 -right-20 h-96 w-96 rounded-full bg-[#f59e0b]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-[#10b981]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          {/* Breadcrumb (sr-only for accessibility & SEO) */}
          <nav aria-label="Breadcrumb" className="sr-only">
            <Link to="/">Home</Link>
            <ChevronRight size={13} />
            <span>Digital Marketing &amp; Paid Ads</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="border-l-4 border-[#f59e0b] pl-5 space-y-3">
                <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight text-white leading-[1.12]">
                  Social Media, Paid Ads &amp;{" "}
                  <span className="bg-gradient-to-r from-[#fbbf24] via-[#34d399] to-[#38bdf8] bg-clip-text text-transparent">
                    Google Business Growth
                  </span>
                </h1>

                <p className="text-sm sm:text-lg text-[#cbd5e1] leading-relaxed max-w-2xl font-medium">
                  Stop paying for empty likes. Our unified Management, Marketing, Paid Advertising, and
                  Google Business Profile (GBP) packages turn local searches and social scrollers
                  into qualified leads and paying customers.
                </p>
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <a
                  href="#dm-packages"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#166534] hover:bg-[#15803d] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/25 transition"
                >
                  Explore All Packages <ArrowRight size={16} />
                </a>
                <a
                  href="#gbp-local-seo"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition"
                >
                  <MapPin size={16} className="text-[#34d399]" /> Why GBP Matters
                </a>
                <button
                  type="button"
                  onClick={openAuditModal}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#f59e0b]/50 bg-[#f59e0b]/15 hover:bg-[#f59e0b]/25 px-5 py-3.5 text-sm font-bold text-[#fde68a] transition cursor-pointer"
                >
                  Free GBP &amp; Ad Audit
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full rounded-3xl bg-[#041810]/90 p-4 sm:p-5 shadow-2xl shadow-black/40 border-2 border-[#f59e0b]/60">
                <DigitalMarketingHeroVisual />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ PACKAGES SECTION ══════════════ */}
      <section id="dm-packages" className="scroll-mt-24 bg-[#f8fafc] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mx-auto max-w-[1440px]">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
              Choose Your Growth &amp; Marketing Package
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              <strong>Paid Marketing &amp; Advertisement</strong> plans,{" "}
              <strong>Social Media Management</strong>, or <strong>3 Customized Combined Packages</strong>{" "}
              (Management + Marketing + Ads + GBP).
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {[
              { id: "marketing", label: "Marketing & Advertisement (5 Plans)", icon: Megaphone },
              { id: "management", label: "Social Media Management (4 Plans)", icon: Share2 },
              { id: "combined", label: "Management + Marketing + Ads (3 New)", icon: SlidersHorizontal },
              { id: "all", label: "View All 12 Plans", icon: Layers },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as DMPackageCategory | "all")}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition cursor-pointer ${active
                    ? "bg-[#166534] text-white shadow-md shadow-emerald-950/15"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-emerald-300 hover:text-[#166534]"
                    }`}
                >
                  <tab.icon size={15} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {displayedPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 ${pkg.isPopular
                  ? "border-[#166534] ring-2 ring-[#166534]/20 shadow-xl shadow-emerald-950/10"
                  : "border-slate-200 shadow-sm hover:shadow-lg hover:border-emerald-300"
                  }`}
              >
                <div>
                  {/* Top Badges */}
                  {pkg.badge && (
                    <div className="mb-3">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider ${pkg.isPopular
                          ? "bg-[#166534] text-white"
                          : pkg.category === "combined"
                            ? "bg-amber-100 text-amber-800 border border-amber-200"
                            : "bg-slate-100 text-slate-700"
                          }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>
                  )}

                  <h3 className="text-xl font-black text-slate-900">{pkg.name}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{pkg.tagline}</p>

                  {/* Price Box */}
                  <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-2xl font-black text-[#166534]">{pkg.price}</span>
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        {pkg.billingCycle}
                      </span>
                    </div>
                    {pkg.adSpendNote && (
                      <p className="mt-1.5 text-[11px] font-medium text-slate-600 leading-snug">
                        {pkg.adSpendNote}
                      </p>
                    )}
                  </div>

                  {/* Best For */}
                  <p className="mt-3 text-[11px] text-slate-500 leading-snug">
                    <strong className="text-slate-700">Best for:</strong> {pkg.bestFor}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                      What’s Included
                    </p>
                    {pkg.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#166534]">
                          <Check size={10} strokeWidth={3} />
                        </span>
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  onClick={() => openPackageModal(pkg)}
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-bold transition cursor-pointer ${pkg.isPopular
                    ? "bg-[#166534] hover:bg-[#14532d] text-white shadow-md"
                    : "bg-slate-900 hover:bg-[#166534] text-white"
                    }`}
                >
                  <span>Select {pkg.name}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 15-COMPETITOR ANALYSIS MATRIX ══════════════ */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mx-auto max-w-[1440px]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Why Businesses Choose Optiverse Over Other Agencies
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              We analyzed 15–20 digital marketing &amp; social media agencies in Kathmandu &amp; Lalitpur and packed 2× more deliverables into the exact same budget, with zero hidden fees.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-12 bg-slate-900 text-white text-xs font-extrabold uppercase tracking-wider p-4">
              <div className="md:col-span-4">Area</div>
              <div className="md:col-span-8 text-emerald-300 hidden md:block">Optiverse Advantage</div>
            </div>
            <div className="divide-y divide-slate-200 bg-white">
              {competitorBenchmarks.map((row) => (
                <div key={row.dimension} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 sm:p-5 items-center">
                  <div className="md:col-span-4 font-extrabold text-sm text-slate-900">
                    {row.dimension}
                  </div>
                  <div className="md:col-span-8 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-800 bg-emerald-50/60 rounded-xl p-3 border border-emerald-100">
                    <CheckCircle2 size={16} className="shrink-0 text-[#166534] mt-0.5" />
                    <span>{row.optiverseAdvantage}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ DEDICATED GOOGLE BUSINESS PROFILE (GBP) SECTION ══════════════ */}
      <section id="gbp-local-seo" className="scroll-mt-24 bg-gradient-to-b from-[#041b11] to-[#071c54] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-white">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
                Why Google Business Profile Is Your{" "}
                <span className="text-emerald-400">#1 Local Lead Engine</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                Social media interrupts people while they scroll—but{" "}
                <strong className="text-white">Google Business Profile</strong> captures buyers at
                the exact second they search <em>“best [your service] in Lalitpur / Kathmandu / Nepal”</em>.
                Without an optimized GBP, your competitors in the Google Maps 3-Pack get the calls,
                directions, and WhatsApp inquiries for free.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openAuditModal}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-3 text-xs sm:text-sm transition cursor-pointer"
                >
                  <TrendingUp size={16} /> Book Free GBP &amp; Map Audit
                </button>
              </div>
            </div>

            {/* 4 GBP Importance Stats */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {gbpImportanceStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/15 bg-white/8 p-5 backdrop-blur-sm"
                >
                  <p className="text-3xl font-black text-emerald-400">{stat.value}</p>
                  <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-white">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-300 leading-snug">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3 GBP Optimization Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gbpOptimizationPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  <div className="mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-white">{pillar.title}</h3>
                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">{pillar.description}</p>
                </div>
                <ul className="mt-5 pt-4 border-t border-white/10 space-y-2">
                  {pillar.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-slate-200">
                      <Check size={14} className="shrink-0 text-emerald-400 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ FAQ SECTION ══════════════ */}
      <section className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="text-2xl sm:text-3xl font-black text-center text-slate-900 mb-8">
            Digital Marketing &amp; GBP FAQs
          </h2>
          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />

      <DMInquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedPkg={selectedPkg}
        isGbpAudit={isGbpAudit}
      />
    </>
  );
}
