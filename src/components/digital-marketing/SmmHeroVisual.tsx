import { Play, Heart, Calendar, Video, Sparkles, CheckCircle2, MapPin } from "lucide-react";

/**
 * Transparent-background vector & floating-element hero visual for Social Media Management.
 * Avoids any outer box/frame so it blends directly into the #03130c hero canvas.
 */
export default function SmmHeroVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-md lg:max-w-lg aspect-[4/3] select-none flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Subtle ambient glow behind floating phone & badges */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,rgba(6,182,212,0.12)_48%,transparent_72%)] blur-xl" />

      {/* Orbit rings SVG */}
      <svg
        viewBox="0 0 480 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <circle cx="240" cy="180" r="142" stroke="rgba(52,211,153,0.14)" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="240" cy="180" r="102" stroke="rgba(34,211,238,0.14)" strokeWidth="1" strokeDasharray="3 6" />
      </svg>

      {/* Central Floating Phone Mockup (Reels + Profile Grid) */}
      <div className="relative z-10 w-44 sm:w-48 rounded-[2rem] border-2 border-emerald-400/35 bg-[#051a11]/90 p-2.5 shadow-2xl shadow-emerald-950/80 backdrop-blur-md">
        {/* Top notch */}
        <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-white/15" />

        {/* Vertical Reel Preview */}
        <div className="relative aspect-[9/11] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/25 via-teal-500/15 to-cyan-500/25 border border-white/10 flex flex-col items-center justify-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 border border-white/30 text-white backdrop-blur-sm">
            <Play size={18} fill="currentColor" className="ml-0.5" />
          </div>
          <span className="mt-2 text-[10px] font-bold tracking-wider uppercase text-emerald-200">
            Reels Studio
          </span>

          {/* Bottom progress bar */}
          <div className="absolute bottom-2.5 inset-x-3 h-1 rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300" />
          </div>
        </div>

        {/* Mini 3-column aesthetic feed grid */}
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          <div className="aspect-square rounded-lg bg-emerald-400/20 border border-emerald-400/20" />
          <div className="aspect-square rounded-lg bg-cyan-400/20 border border-cyan-400/20" />
          <div className="aspect-square rounded-lg bg-lime-400/20 border border-lime-400/20" />
        </div>
      </div>

      {/* Floating Badge 1: Content Calendar */}
      <div className="absolute top-4 left-2 sm:left-4 z-20 flex items-center gap-2.5 rounded-2xl border border-emerald-400/25 bg-[#062015]/85 px-3.5 py-2.5 backdrop-blur-md shadow-lg shadow-black/30">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
          <Calendar size={16} />
        </div>
        <div>
          <p className="text-xs font-extrabold text-white leading-tight">Monthly Calendar</p>
          <p className="text-[10px] text-emerald-300 font-semibold flex items-center gap-1">
            <CheckCircle2 size={10} /> Posts &amp; Carousels
          </p>
        </div>
      </div>

      {/* Floating Badge 2: Reels Shoot & Edit */}
      <div className="absolute top-7 right-2 sm:right-3 z-20 flex items-center gap-2 rounded-2xl border border-cyan-400/25 bg-[#062015]/85 px-3.5 py-2 backdrop-blur-md shadow-lg shadow-black/30">
        <Video size={16} className="text-cyan-300" />
        <div>
          <p className="text-[11px] font-extrabold text-white leading-tight">Reels Shoot &amp; Edit</p>
          <p className="text-[10px] text-cyan-300 font-semibold">Scripting • DaVinci</p>
        </div>
      </div>

      {/* Floating Badge 3: Organic Engagement */}
      <div className="absolute bottom-6 left-3 sm:left-6 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-[#062015]/85 px-3.5 py-2 backdrop-blur-md shadow-lg shadow-black/30">
        <Heart size={14} className="text-rose-400" fill="currentColor" />
        <span className="text-[11px] font-bold text-slate-100">Reach &amp; Community</span>
      </div>

      {/* Floating Badge 4: Profile + GBP Sync */}
      <div className="absolute bottom-5 right-3 sm:right-6 z-20 flex items-center gap-2 rounded-2xl border border-emerald-400/25 bg-[#062015]/85 px-3.5 py-2 backdrop-blur-md shadow-lg shadow-black/30">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime-400/15 text-lime-300">
          <Sparkles size={14} />
        </div>
        <div>
          <p className="text-[11px] font-extrabold text-white leading-tight">Bio &amp; Grid Sync</p>
          <p className="text-[10px] text-slate-300 flex items-center gap-1">
            <MapPin size={10} className="text-emerald-400" /> FB • IG • LI • GBP
          </p>
        </div>
      </div>
    </div>
  );
}
