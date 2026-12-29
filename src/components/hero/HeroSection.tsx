import { Link } from "react-router-dom";

import heroBanner from "../../assets/hero/Futuristic-Digital-Marketing-Banner.png";

export default function HeroSection() {
  return (
    <section
      className="relative h-auto sm:h-auto lg:h-[calc(100vh-105px)] min-h-0 sm:min-h-[640px] w-full overflow-hidden bg-[#040816]"
      aria-label="Hero — Optiverse IT Solution, Top IT Company in Nepal"
    >
      <div className="absolute inset-0 bg-[#040816]" aria-hidden="true">
        {/* Hero background image — fetchpriority high for LCP */}
        <img
          src={heroBanner}
          alt="Optiverse IT Solution - Web Development & Digital Marketing Nepal"
          className="absolute inset-0 w-full h-full object-cover object-center sm:object-right pointer-events-none select-none opacity-65 sm:opacity-100"
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          width="1200"
          height="800"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#040816] via-[#040816]/60 to-[#040816]/20 sm:hidden"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-[#040816]/60 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-center px-4 py-16 sm:px-6 sm:pt-12 sm:pb-8 lg:px-8 lg:pt-14">
        <div className="max-w-4xl text-white">
          {/* SEO Screen-Reader Landmark (Visually Hidden) */}
          <span className="sr-only">Optiverse IT Solution Pvt. Ltd. (OptiverseIT)</span>

          {/* H1 Heading */}
          <h1 className="tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)] text-white">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-black leading-[1.08]">
              Optiverse IT Solution
            </span>
            <span className="block mt-2 sm:mt-2.5 text-xl sm:text-2xl md:text-3xl lg:text-[34px] font-bold text-green-400 leading-snug">
              Digital Success in Tomorrow's World
            </span>
          </h1>

          <p className="mt-4 sm:mt-6 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base md:text-justify">
            Welcome to <strong className="font-semibold text-white">Optiverse IT Solution Pvt. Ltd.<span className="sr-only"> (OptiverseIT)</span></strong>. We engineer high-performance <strong className="font-semibold text-white">IT solutions</strong>, custom website development, digital marketing, SEO, and commercial video creation to accelerate business growth in Nepal.
          </p>

          <h2 className="mt-14 sm:mt-20 lg:mt-24 text-lg font-extrabold tracking-wide sm:text-xl md:text-2xl">
            Your Success Our Mission
          </h2>

          <div className="mt-5 sm:mt-6 flex flex-wrap gap-3.5">
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-md bg-amber-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-amber-700 shadow-lg shadow-amber-950/20"
              aria-label="Explore our IT services"
            >
              Explore Services →
            </a>

            <Link
              to="/connect-with-us"
              className="inline-flex items-center justify-center rounded-md border border-white/30 bg-white/10 px-6 py-3 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              aria-label="Book a free consultation"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
