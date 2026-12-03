import { MapPin, TrendingUp, Target, Star, MessageCircle, BarChart3 } from "lucide-react";

/**
 * Transparent-background vector & floating-element hero visual for Digital Marketing.
 * Avoids any outer box/frame so it blends directly into the #03130c hero canvas.
 */
export default function DigitalMarketingHeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-md lg:max-w-lg aspect-[4/3] select-none flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Subtle ambient glow behind floating elements */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,rgba(6,182,212,0.10)_45%,transparent_72%)] blur-xl" />

      {/* Transparent SVG Growth Curve & Radar Rings */}
      <svg
        viewBox="0 0 480 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="dmCurveGrad" x1="40" y1="270" x2="430" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="55%" stopColor="#84cc16" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id="dmAreaGrad" x1="240" y1="80" x2="240" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="dmBarGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#065f46" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Subtle circular orbit arcs */}
        <circle cx="245" cy="185" r="138" stroke="rgba(52,211,153,0.12)" strokeWidth="1" strokeDasharray="5 7" />
        <circle cx="245" cy="185" r="95" stroke="rgba(34,211,238,0.12)" strokeWidth="1" strokeDasharray="3 6" />

        {/* Floating vertical analytics bars */}
        <rect x="82" y="226" width="22" height="58" rx="6" fill="url(#dmBarGrad)" />
        <rect x="132" y="202" width="22" height="82" rx="6" fill="url(#dmBarGrad)" />
        <rect x="182" y="182" width="22" height="102" rx="6" fill="url(#dmBarGrad)" />
        <rect x="232" y="152" width="22" height="132" rx="6" fill="url(#dmBarGrad)" />
        <rect x="282" y="124" width="22" height="160" rx="6" fill="url(#dmBarGrad)" />
        <rect x="332" y="92" width="22" height="192" rx="6" fill="url(#dmBarGrad)" />

        {/* Area fill under ROI curve */}
        <path
          d="M 60 264 C 120 250, 155 212, 205 198 C 255 184, 285 135, 345 104 C 378 86, 405 78, 424 68 L 424 284 L 60 284 Z"
          fill="url(#dmAreaGrad)"
        />

        {/* Main glowing upward ROI line */}
        <path
          d="M 60 264 C 120 250, 155 212, 205 198 C 255 184, 285 135, 345 104 C 378 86, 405 78, 424 68"
          stroke="url(#dmCurveGrad)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Arrowhead at top-right */}
        <path
          d="M 408 62 L 428 65 L 421 84"
          stroke="#22d3ee"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data nodes */}
        <circle cx="143" cy="222" r="5" fill="#03130c" stroke="#34d399" strokeWidth="3" />
        <circle cx="243" cy="172" r="5.5" fill="#03130c" stroke="#a3e635" strokeWidth="3" />
        <circle cx="343" cy="105" r="6" fill="#03130c" stroke="#22d3ee" strokeWidth="3" />
      </svg>

      {/* Floating Badge 1: Google Business Profile 3-Pack */}
      <div className="absolute top-3 left-2 sm:left-4 z-20 flex items-center gap-2.5 rounded-2xl border border-emerald-400/25 bg-[#062015]/85 px-3.5 py-2.5 backdrop-blur-md shadow-lg shadow-black/30">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
          <MapPin size={18} />
        </div>
        <div>
          <p className="text-xs font-extrabold text-white leading-tight">GBP Maps 3-Pack</p>
          <div className="mt-0.5 flex items-center gap-0.5 text-amber-400">
            <Star size={10} fill="currentColor" />
            <Star size={10} fill="currentColor" />
            <Star size={10} fill="currentColor" />
            <Star size={10} fill="currentColor" />
            <Star size={10} fill="currentColor" />
            <span className="ml-1 text-[10px] font-semibold text-emerald-300">Local Calls</span>
          </div>
        </div>
      </div>

      {/* Floating Badge 2: Meta + Google Ads ROAS */}
      <div className="absolute top-6 right-2 sm:right-3 z-20 flex items-center gap-2 rounded-2xl border border-cyan-400/25 bg-[#062015]/85 px-3.5 py-2 backdrop-blur-md shadow-lg shadow-black/30">
        <TrendingUp size={16} className="text-cyan-300" />
        <div>
          <p className="text-[11px] font-extrabold text-white leading-tight">Paid Ads ROI</p>
          <p className="text-[10px] text-cyan-300 font-semibold">Meta • Google • TikTok</p>
        </div>
      </div>

      {/* Floating Badge 3: Lead Funnel */}
      <div className="absolute bottom-4 left-4 sm:left-8 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-[#062015]/85 px-3.5 py-2 backdrop-blur-md shadow-lg shadow-black/30">
        <Target size={15} className="text-lime-300" />
        <span className="text-[11px] font-bold text-slate-100">Pixel + Retargeting</span>
      </div>

      {/* Floating Badge 4: WhatsApp & CPL */}
      <div className="absolute bottom-5 right-3 sm:right-6 z-20 flex items-center gap-2.5 rounded-2xl border border-emerald-400/25 bg-[#062015]/85 px-3.5 py-2.5 backdrop-blur-md shadow-lg shadow-black/30">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
          <MessageCircle size={16} />
        </div>
        <div>
          <p className="text-xs font-extrabold text-white leading-tight">WhatsApp Leads</p>
          <p className="text-[10px] text-slate-300 flex items-center gap-1">
            <BarChart3 size={10} className="text-emerald-400" /> Live CPL Tracking
          </p>
        </div>
      </div>
    </div>
  );
}
