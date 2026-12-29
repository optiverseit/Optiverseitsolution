import { useEffect } from "react";
import ContactSection from "../components/hero/ContactSection";
import Footer from "../components/hero/Footer";
import waveTexture from "../assets/hero/wave-texture.png";
import { MapPin, Mail, Phone, Clock, ExternalLink } from "lucide-react";
import SEOHead from "../components/seo/SEOHead";
import { BUSINESS_ENTITY, getLocalBusinessReference } from "../data/businessEntity";

const contactPageSchema = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${BUSINESS_ENTITY.url}/connect-with-us#webpage`,
    "url": `${BUSINESS_ENTITY.url}/connect-with-us`,
    "name": "Contact Optiverse IT Solution Pvt. Ltd. | IT Company in Lalitpur, Nepal",
    "description": "Get in touch with Optiverse IT Solution Pvt. Ltd. in Jawalakhel, Lalitpur, Nepal for custom web development, SEO, digital marketing, and IT solutions.",
    "isPartOf": { "@id": `${BUSINESS_ENTITY.url}/#website` },
    "mainEntity": getLocalBusinessReference(),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BUSINESS_ENTITY.url}/` },
      { "@type": "ListItem", "position": 2, "name": "Connect With Us", "item": `${BUSINESS_ENTITY.url}/connect-with-us` },
    ],
  },
];

export default function ConnectWithUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEOHead
        title="Contact Optiverse IT Solution Pvt. Ltd. | Lalitpur, Kathmandu, Bhaktapur & Nepal"
        description="Contact Optiverse IT Solution Pvt. Ltd. (OptiverseIT) at Pulchowk - Dhobighat Rd, Jawalakhel, Lalitpur, Nepal. Serving Lalitpur, Kathmandu, Bhaktapur & Nepal for web development, SEO, digital marketing, video production & IT solutions."
        keywords="contact Optiverse IT Solution, IT company Lalitpur Kathmandu Nepal, IT company Kathmandu Nepal, IT company Bhaktapur Nepal, Jawalakhel IT agency, web development SEO Lalitpur, optiverseit contact"
        canonicalPath="/connect-with-us"
        structuredData={contactPageSchema}
      />
      {/* ── Page Hero Banner ── */}
      <section className="relative overflow-hidden bg-[#071c54] py-12 sm:py-16 px-6">
        {/* Wave texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay bg-cover bg-center"
          style={{ backgroundImage: `url(${waveTexture})` }}
        />
        <div className="pointer-events-none absolute inset-0 bg-black/20" />

        <div className="relative z-10 max-w-[1440px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">

            {/* LEFT — Heading */}
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                Let's Build Something{" "}
                <span className="text-[#d97706]">Great Together</span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg">
                Tell us about your project. Our team will get back to you within
                24 hours with a tailored plan — no pushy sales, just an honest
                conversation.
              </p>
            </div>

            {/* RIGHT — Contact info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Office */}
              <div className="flex flex-col gap-2 bg-white/8 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-xl bg-[#d97706]/20 border border-[#d97706]/30 flex items-center justify-center text-[#d97706]">
                  <MapPin size={18} />
                </div>
                <p className="text-white/50 text-[11px] font-semibold uppercase tracking-wider">Our Office</p>
                <p className="text-white text-sm font-semibold leading-snug">
                  {BUSINESS_ENTITY.address.fullDisplay}
                </p>
                <a
                  href={BUSINESS_ENTITY.gbp.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#fbbf24] hover:underline mt-0.5"
                >
                  View Google Business Profile <ExternalLink size={12} />
                </a>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2 bg-white/8 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-xl bg-[#d97706]/20 border border-[#d97706]/30 flex items-center justify-center text-[#d97706]">
                  <Mail size={18} />
                </div>
                <p className="text-white/50 text-[11px] font-semibold uppercase tracking-wider">Email Us</p>
                <a
                  href="mailto:optiverseitsolution@gmail.com"
                  className="break-all text-white text-sm font-semibold leading-snug hover:text-[#d97706] transition-colors"
                >
                  optiverseitsolution@gmail.com
                </a>
              </div>

              {/* Phone — two numbers stacked vertically */}
              <div className="flex flex-col gap-2 bg-white/8 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-xl bg-[#d97706]/20 border border-[#d97706]/30 flex items-center justify-center text-[#d97706]">
                  <Phone size={18} />
                </div>
                <p className="text-white/50 text-[11px] font-semibold uppercase tracking-wider">Call Us</p>
                <a
                  href="tel:+9779803713931"
                  className="text-white text-sm font-semibold leading-snug hover:text-[#d97706] transition-colors"
                >
                  +977 - 9803713931
                </a>
                <a
                  href="tel:+9779824790012"
                  className="text-white text-sm font-semibold leading-snug hover:text-[#d97706] transition-colors"
                >
                  +977 - 9824790012
                </a>
              </div>

              {/* Open Time & Response */}
              <div className="flex flex-col gap-2 bg-white/8 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <div className="w-9 h-9 rounded-xl bg-[#d97706]/20 border border-[#d97706]/30 flex items-center justify-center text-[#d97706]">
                  <Clock size={18} />
                </div>
                <p className="text-white/50 text-[11px] font-semibold uppercase tracking-wider">Open Hours</p>
                <p className="text-white text-sm font-semibold leading-snug">
                  9:00 AM to 6:00 PM
                </p>
                <p className="text-white/75 text-xs">Sunday to Friday</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Contact Form Section ── */}
      <ContactSection />

      <Footer />
    </>
  );
}
