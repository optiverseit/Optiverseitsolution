// src/components/website-development/WebsiteDevHero.tsx
import {
  CheckCircle2,
  ArrowRight,
  Globe,
  TrendingUp,
  Layers,
} from "lucide-react";

interface WebsiteDevHeroProps {
  onOpenAudit: () => void;
}

export default function WebsiteDevHero({ onOpenAudit }: WebsiteDevHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#03130c] pt-20 sm:pt-28 lg:pt-28 pb-16 sm:pb-20 text-white min-h-[540px] lg:min-h-[600px] flex items-center">
      {/* Subtle Emerald & Cyan Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(22,163,74,0.28),transparent_42%),radial-gradient(circle_at_85%_70%,rgba(14,165,233,0.16),transparent_42%)]"
        aria-hidden="true"
      />
      {/* Subtle Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="lg:col-span-7 text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.14] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
              Websites &amp; Business Systems{" "}
              <span className="text-[#22c55e]">Engineered for Nepal</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/90 font-normal">
              Get a modern, mobile-first website designed to generate real customer inquiries across Nepal. Transparent pricing with guaranteed delivery, local payment gateways, Google Maps ranking, and dedicated support.
            </p>

            {/* Clean Trust Highlights Row */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-semibold text-slate-200">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#22c55e] shrink-0" />
                100% Milestone-Based Release
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#22c55e] shrink-0" />
                eSewa, Khalti &amp; Fonepay Ready
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={16} className="text-[#22c55e] shrink-0" />
                Guaranteed 4–6 Week Launch
              </span>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#packages-section"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-xl shadow-amber-950/30 transition hover:scale-[1.02]"
              >
                <span>Explore The 3 SME Packages</span>
                <ArrowRight size={16} />
              </a>

              <button
                type="button"
                onClick={onOpenAudit}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition cursor-pointer"
              >
                <span>Book Free 30-Min Audit</span>
              </button>
            </div>
          </div>

          {/* Right Column: Website Package Tiers Showcase */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-emerald-400/25 bg-[#072015]/90 p-5 sm:p-6 backdrop-blur-md shadow-2xl shadow-black/50">
              <div className="space-y-3.5">
                {/* Tier 1: Starter */}
                <a
                  href="#packages-section"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/[0.07] hover:bg-white/[0.12] hover:border-emerald-400/50 p-4 transition"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-emerald-300 group-hover:bg-emerald-500/25 transition">
                      <Globe size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-white truncate">
                        Starter Website
                      </p>
                      <p className="text-xs text-slate-300 truncate">
                        5–6 Pages, Mobile-First, 4–6 Weeks
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-base font-black text-white">
                      Rs. 24,999/-
                    </span>
                    <ArrowRight size={15} className="text-slate-300 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition" />
                  </div>
                </a>

                {/* Tier 2: Growth + SEO (Featured) */}
                <a
                  href="#packages-section"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-emerald-400/60 bg-emerald-800/45 hover:bg-emerald-800/65 p-4 transition ring-1 ring-emerald-400/30"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/30 text-emerald-200">
                      <TrendingUp size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-extrabold text-white truncate">
                          Growth + SEO Website
                        </p>
                        <span className="rounded-full bg-emerald-400/25 border border-emerald-300/40 px-2 py-0.5 text-[10px] font-bold text-emerald-100 shrink-0">
                          Popular
                        </span>
                      </div>
                      <p className="text-xs text-emerald-100/85 truncate">
                        8–12 Pages, Dynamic API, Local SEO
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-base font-black text-emerald-300">
                      Rs. 44,999/-
                    </span>
                    <ArrowRight size={15} className="text-emerald-200 group-hover:translate-x-0.5 transition" />
                  </div>
                </a>

                {/* Tier 3: Custom Systems */}
                <a
                  href="#packages-section"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/[0.07] hover:bg-white/[0.12] hover:border-cyan-400/50 p-4 transition"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-cyan-300 group-hover:bg-cyan-500/25 transition">
                      <Layers size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-white truncate">
                        Custom Business Systems
                      </p>
                      <p className="text-xs text-slate-300 truncate">
                        Portals, eSewa/Khalti, Bespoke APIs
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs sm:text-sm font-extrabold text-cyan-200">
                      Custom Quote
                    </span>
                    <ArrowRight size={15} className="text-slate-300 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
