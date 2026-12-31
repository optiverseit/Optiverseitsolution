// src/components/website-development/WebsiteDevHeader.tsx
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

interface WebsiteDevHeaderProps {
  title?: string;
  badgeText?: string;
  packageTitle?: string;
  packageTier?: string;
  tagline?: string;
  timeline?: string;
  startingPrice?: string;
  priceSubtext?: string;
  showBackButton?: boolean;
  onRequestPackage?: () => void;
}

export default function WebsiteDevHeader({
  title = "Website Development",
  badgeText = "Website Packages",
  packageTitle,
  packageTier,
  tagline,
  timeline,
  startingPrice,
  priceSubtext,
  showBackButton = false,
  onRequestPackage,
}: WebsiteDevHeaderProps) {
  const whatsappText = encodeURIComponent(
    `Hello Optiverse IT Solution, I am interested in the ${packageTitle || title} package (${startingPrice || ""}). Please share more details.`
  );

  return (
    <section className="relative overflow-hidden w-full bg-gradient-to-br from-[#071633] via-[#0b2347] to-[#0d3b2e] pt-16 sm:pt-20 pb-12 sm:pb-14 text-white border-b-4 border-[#f59e0b]">
      {/* Warm Amber & Emerald Ambient Glows */}
      <div
        className="pointer-events-none absolute -top-28 -right-20 h-96 w-96 rounded-full bg-[#f59e0b]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 left-1/4 h-80 w-80 rounded-full bg-[#10b981]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb Navigation (kept sr-only for accessibility & SEO) */}
        <nav
          aria-label="Breadcrumb"
          className="sr-only"
        >
          <Link to="/" className="hover:text-[#fbbf24] transition">
            Home
          </Link>
          <ChevronRight size={14} className="text-[#64748b]" />
          <Link
            to="/services/website-development"
            className="inline-flex items-center gap-1.5 text-[#34d399] hover:text-[#6ee7b7] transition font-bold"
          >
            {showBackButton && <ArrowLeft size={14} />}
            <span>{title}</span>
          </Link>
          {packageTitle && (
            <>
              <ChevronRight size={14} className="text-[#64748b]" />
              <span className="text-white font-bold truncate max-w-[240px] sm:max-w-none">
                {packageTitle}
              </span>
            </>
          )}
        </nav>

        {/* Main Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-md bg-[#f59e0b] px-3.5 py-1 text-xs font-black uppercase tracking-wide text-[#071633] shadow-sm">
                {badgeText}
              </span>

              {packageTier && (
                <span className="inline-flex items-center rounded-md bg-[#10b981]/15 border border-[#34d399]/40 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#6ee7b7]">
                  {packageTier}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#cbd5e1]">
                <ShieldCheck size={15} className="text-[#fbbf24]" />
                Official Optiverse Package
              </span>
            </div>

            {packageTitle ? (
              <div className="border-l-4 border-[#f59e0b] pl-5 space-y-2.5">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-black tracking-tight text-white leading-[1.12]">
                  {packageTitle}
                </h1>
                <p className="text-sm sm:text-base text-[#cbd5e1] max-w-2xl leading-relaxed font-medium">
                  {tagline
                    ? "Engineered by Optiverse IT Solution Pvt. Ltd. for fast loading, local SEO visibility, and high-converting client inquiries across Nepal."
                    : "Engineered by Optiverse IT Solution Pvt. Ltd. for businesses in Nepal."}
                </p>
              </div>
            ) : (
              <div className="border-l-4 border-[#f59e0b] pl-5">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.15]">
                  Fixed SME Website &amp; Workflow Packages
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-[#cbd5e1] max-w-2xl leading-relaxed">
                  Clear deliverables, guaranteed timelines, and local payment gateways for Nepali businesses.
                </p>
              </div>
            )}

            {/* Unified Glass Spec Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md max-w-3xl">
              {timeline && (
                <div className="flex items-center gap-3 px-4 py-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f59e0b]/20 text-[#fbbf24]">
                    <Clock size={17} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#fbbf24]">
                      Delivery Timeline
                    </span>
                    <span className="block text-xs sm:text-sm font-bold text-white truncate">
                      {timeline}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 px-4 py-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#10b981]/20 text-[#34d399]">
                  <CheckCircle2 size={17} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#34d399]">
                    Architecture
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-white truncate">
                    Mobile-First &amp; SEO
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 px-4 py-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#38bdf8]/20 text-[#38bdf8]">
                  <ShieldCheck size={17} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#38bdf8]">
                    Warranty &amp; Care
                  </span>
                  <span className="block text-xs sm:text-sm font-bold text-white truncate">
                    Dedicated Nepal Support
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Investment & Action Card */}
          {startingPrice && (
            <div className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-2xl border-2 border-[#f59e0b]/80 bg-white p-6 shadow-2xl shadow-black/40">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#f59e0b] via-[#10b981] to-[#071633]" />
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#b45309]">
                      Fixed Investment
                    </span>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black tracking-tight text-[#071633]">
                        {startingPrice}
                      </span>
                    </div>
                    {priceSubtext && (
                      <span className="mt-1 block text-xs font-medium text-slate-500">
                        {priceSubtext}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                  {onRequestPackage && (
                    <button
                      type="button"
                      onClick={onRequestPackage}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#14532d] transition cursor-pointer"
                    >
                      <span>Book This Package</span>
                      <ArrowRight size={16} />
                    </button>
                  )}
                  <a
                    href={`https://wa.me/9779803713931?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0b2347]/20 bg-[#f8fafc] px-4 py-2.5 text-sm font-bold text-[#0b2347] hover:bg-[#e2e8f0]/60 transition"
                  >
                    <MessageCircle size={16} className="text-[#166534]" />
                    <span>WhatsApp Consultation</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
