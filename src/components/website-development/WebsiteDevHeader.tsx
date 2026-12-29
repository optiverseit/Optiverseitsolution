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
    <section className="relative overflow-hidden w-full bg-gradient-to-br from-emerald-50/85 via-white to-slate-50 pt-16 sm:pt-20 pb-10 sm:pb-12 border-b border-emerald-100/90">
      {/* Soft Ambient Accents */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-teal-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500"
        >
          <Link to="/" className="hover:text-[#166534] transition">
            Home
          </Link>
          <ChevronRight size={14} className="text-slate-400" />
          <Link
            to="/services/website-development"
            className="inline-flex items-center gap-1.5 text-[#166534] hover:text-emerald-700 transition font-bold"
          >
            {showBackButton && <ArrowLeft size={14} />}
            <span>{title}</span>
          </Link>
          {packageTitle && (
            <>
              <ChevronRight size={14} className="text-slate-400" />
              <span className="text-slate-900 font-bold truncate">{packageTitle}</span>
            </>
          )}
        </nav>

        {/* Main Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-[#166534] px-3.5 py-1 text-xs font-extrabold text-white shadow-sm">
                {badgeText}
              </span>

              {packageTier && (
                <span className="inline-flex items-center rounded-full bg-emerald-100/80 border border-emerald-200 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#166534]">
                  {packageTier}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <ShieldCheck size={15} className="text-[#166534]" />
                Official Optiverse Package
              </span>
            </div>

            {packageTitle ? (
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight text-slate-900 leading-[1.15]">
                  {packageTitle}
                </h1>
                {tagline && (
                  <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed font-medium">
                    {tagline}
                  </p>
                )}
              </div>
            ) : (
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-[1.15]">
                  Fixed SME Website &amp; Workflow Packages
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                  Clear deliverables, guaranteed timelines, and local payment gateways for Nepali businesses.
                </p>
              </div>
            )}

            {/* Quick Value Highlights */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-semibold text-slate-700">
              {timeline && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} className="text-[#166534]" />
                  Delivery: {timeline}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#166534]" />
                Mobile-First &amp; Technical SEO
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#166534]" />
                Dedicated Nepal Support
              </span>
            </div>
          </div>

          {/* Right Investment & Action Card */}
          {startingPrice && (
            <div className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-2xl border border-emerald-200/90 bg-white p-6 shadow-xl shadow-emerald-950/5">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#166534] via-emerald-600 to-teal-500" />
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#166534]">
                      Fixed Investment
                    </span>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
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
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#166534] px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-emerald-800 transition cursor-pointer"
                    >
                      <span>Book This Package</span>
                      <ArrowRight size={16} />
                    </button>
                  )}
                  <a
                    href={`https://wa.me/9779803713931?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-sm font-bold text-[#166534] hover:bg-emerald-100/80 transition"
                  >
                    <MessageCircle size={16} />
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
