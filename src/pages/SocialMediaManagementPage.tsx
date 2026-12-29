import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Share2,
  Check,
  MapPin,
  TrendingUp,
  Video,
  Calendar,
  Hash,
  MessageSquare,
  ArrowRight,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import SEOHead from "../components/seo/SEOHead";
import Footer from "../components/hero/Footer";
import DMInquiryModal from "../components/digital-marketing/DMInquiryModal";
import {
  socialMediaManagementPackages,
  combinedMarketingPackages,
  gbpImportanceStats,
  gbpOptimizationPillars,
  type DMPackage,
} from "../data/digitalMarketingPackagesData";
import { BUSINESS_ENTITY } from "../data/businessEntity";
import SmmHeroVisual from "../components/digital-marketing/SmmHeroVisual";

const optimizationModules = [
  {
    icon: Share2,
    platform: "Facebook & Meta Business Suite",
    title: "Page Authority & Messenger Funnel Optimization",
    points: [
      "Complete page bio, CTA button, category & vanity URL setup",
      "Automated Messenger greeting, FAQ quick replies & WhatsApp link",
      "Festival posts, branded carousels & pinned conversion posts",
    ],
  },
  {
    icon: Video,
    platform: "Instagram & TikTok",
    title: "Reels Retention, Bio & Visual Grid Optimization",
    points: [
      "High-converting bio with keyword-rich positioning & link-in-bio",
      "Hook-driven Reels shooting, DaVinci Resolve editing & trending audio",
      "Consistent 3-column aesthetic grid & story highlight architecture",
    ],
  },
  {
    icon: BarChart3,
    platform: "LinkedIn Company Page",
    title: "Corporate Credibility & B2B Authority",
    points: [
      "Executive banner, company overview & industry keyword optimization",
      "Thought-leadership posts, case studies & hiring/culture highlights",
      "B2B hashtag research & consistent weekly publishing cadence",
    ],
  },
  {
    icon: MapPin,
    platform: "Google Business Profile (GBP)",
    title: "Local Map Pack & Review Sync",
    points: [
      "NAP consistency across social profiles and Google Maps",
      "Weekly GBP photo & update sync from your social content calendar",
      "Review generation link & keyword-rich response workflow",
    ],
  },
];

export default function SocialMediaManagementPage() {
  const [selectedPkg, setSelectedPkg] = useState<DMPackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGbpAudit, setIsGbpAudit] = useState(false);
  const [showCombined, setShowCombined] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openModal = (pkg: DMPackage) => {
    setSelectedPkg(pkg);
    setIsGbpAudit(false);
    setIsModalOpen(true);
  };

  const openAuditModal = () => {
    setSelectedPkg(null);
    setIsGbpAudit(true);
    setIsModalOpen(true);
  };

  const displayedPackages = showCombined
    ? [...socialMediaManagementPackages, ...combinedMarketingPackages]
    : socialMediaManagementPackages;

  return (
    <>
      <SEOHead
        title="Social Media Management & Optimization Packages in Lalitpur, Kathmandu, Bhaktapur & Nepal | Optiverse"
        description="Professional Social Media Management & Profile Optimization packages (Starter Rs. 15,000, Standard Rs. 30,000, Premium Rs. 45,000 & Custom) for Facebook, Instagram, LinkedIn, TikTok & Google Business Profile in Nepal."
        keywords="social media management Nepal, social media optimization Lalitpur Kathmandu Bhaktapur, Facebook Instagram management packages Nepal, LinkedIn management Nepal, reels shooting editing Kathmandu, Optiverse IT Solution"
        canonicalPath="/services/social-media-management"
        structuredData={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${BUSINESS_ENTITY.url}/services/social-media-management#webpage`,
            "url": `${BUSINESS_ENTITY.url}/services/social-media-management`,
            "name": "Social Media Management & Optimization Packages, Optiverse IT Solution",
            "isPartOf": { "@id": `${BUSINESS_ENTITY.url}/#website` },
            "mainEntity": {
              "@type": "OfferCatalog",
              "name": "Social Media Management & Optimization Packages Nepal",
              "itemListElement": socialMediaManagementPackages.map((pkg, idx) => ({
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
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BUSINESS_ENTITY.url}/` },
              { "@type": "ListItem", "position": 2, "name": "Social Media Management", "item": `${BUSINESS_ENTITY.url}/services/social-media-management` },
            ],
          },
        ]}
      />

      {/* ══════════════ HERO SECTION ══════════════ */}
      <section className="relative overflow-hidden bg-[#03130c] pt-16 pb-20 sm:pt-24 sm:pb-24 px-4 sm:px-6 lg:px-8 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(22,163,74,0.28),transparent_42%),radial-gradient(circle_at_85%_75%,rgba(14,165,233,0.18),transparent_42%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
                Social Media Management &amp;{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-lime-300 to-cyan-300 bg-clip-text text-transparent">
                  Profile Optimization
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Consistent, high-trust brand presence across Facebook, Instagram, LinkedIn, and
                Google Business Profile, complete with custom graphics, Reels shooting &amp; editing,
                content calendars, and monthly reporting.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#smm-packages"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#166534] hover:bg-[#15803d] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition"
                >
                  View SMM Packages <ArrowRight size={16} />
                </a>
                <Link
                  to="/services/digital-marketing"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-6 py-3.5 text-sm font-bold text-white transition"
                >
                  Need Paid Ads Too? View Digital Marketing
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <SmmHeroVisual />
            </div>
          </div>

          {/* Key Pillars Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Calendar, label: "Structured Content Calendar", sub: "Consistent weekly & festival posts" },
              { icon: Video, label: "Reels Shoot & Edit", sub: "Compulsory reels in Standard & Premium" },
              { icon: Hash, label: "Hashtag & Trend Research", sub: "Targeted Nepal & niche reach" },
              { icon: MessageSquare, label: "Profile & GBP Sync", sub: "Optimized bios, CTAs & Maps" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
              >
                <item.icon size={20} className="text-emerald-400 mb-2" />
                <p className="text-sm font-bold text-white">{item.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ SMM PACKAGES SECTION ══════════════ */}
      <section id="smm-packages" className="scroll-mt-24 bg-[#f8fafc] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Multiple Management &amp; Optimization Packages
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-2xl">
                Choose from Starter, Standard, Premium, or Custom Social Media Management, or toggle to
                include our 3 All-in-One Management + Marketing + Ads packages.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCombined((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition cursor-pointer shrink-0 ${
                showCombined
                  ? "bg-[#166534] text-white border-[#166534] shadow-sm"
                  : "bg-white text-slate-800 border-slate-300 hover:border-emerald-400"
              }`}
            >
              <ShieldCheck size={15} />
              {showCombined ? "Showing SMM + Combined Ads Plans (7)" : "+ Include Combined Ads Packages (3)"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {displayedPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.isPopular
                    ? "border-[#166534] ring-2 ring-[#166534]/20 shadow-xl shadow-emerald-950/10"
                    : "border-slate-200 shadow-sm hover:shadow-lg hover:border-emerald-300"
                }`}
              >
                <div>
                  {pkg.badge && (
                    <div className="mb-3">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider ${
                          pkg.isPopular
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

                  <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-2xl font-black text-[#166534]">{pkg.price}</span>
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        {pkg.billingCycle}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-[11px] text-slate-500 leading-snug">
                    <strong className="text-slate-700">Best for:</strong> {pkg.bestFor}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">
                      Deliverables &amp; Optimization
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

                <button
                  type="button"
                  onClick={() => openModal(pkg)}
                  className={`mt-6 w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-bold transition cursor-pointer ${
                    pkg.isPopular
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

      {/* ══════════════ PLATFORM OPTIMIZATION SECTION ══════════════ */}
      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="mx-auto max-w-[1440px]">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              How We Optimize Every Social &amp; Local Channel
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">
              Posting without profile optimization wastes reach. Every Optiverse management plan
              optimizes your bio, keywords, CTAs, and Google Business Profile alignment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {optimizationModules.map((mod) => (
              <div
                key={mod.platform}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 hover:border-emerald-300 hover:bg-white transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-[#166534]">
                    <mod.icon size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                      {mod.platform}
                    </p>
                    <h3 className="text-base font-black text-slate-900">{mod.title}</h3>
                  </div>
                </div>
                <ul className="space-y-2 mt-4">
                  {mod.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check size={14} className="shrink-0 text-[#166534] mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ GBP IMPORTANCE SECTION ══════════════ */}
      <section className="bg-gradient-to-b from-[#041b11] to-[#071c54] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 text-white">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-black">
                Connect Social Content With Google Maps Local Buyers
              </h2>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                Every social media plan syncs with your Google Business Profile so active posts,
                photos, and reviews boost your local ranking in Lalitpur, Kathmandu &amp; Bhaktapur.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openAuditModal}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-3 text-xs sm:text-sm transition cursor-pointer"
              >
                <TrendingUp size={16} /> Book Free GBP Audit
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {gbpImportanceStats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/15 bg-white/8 p-4">
                <p className="text-2xl font-black text-emerald-400">{s.value}</p>
                <p className="text-xs font-extrabold uppercase text-white mt-1">{s.label}</p>
                <p className="text-[11px] text-slate-300 mt-1">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {gbpOptimizationPillars.map((pillar) => (
              <div key={pillar.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  {pillar.metric}
                </p>
                <h3 className="text-base font-black text-white mt-1">{pillar.title}</h3>
                <p className="text-xs text-slate-300 mt-2">{pillar.description}</p>
              </div>
            ))}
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
