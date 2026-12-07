import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  CheckCircle2,
  ArrowRight,
  User,
  Briefcase,
  Sparkles,
  Clock,
  ChevronDown,
} from "lucide-react";
import waveTexture from "../../assets/hero/wave-texture.png";

export default function TransformationCTASection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Website Development");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    const msg = encodeURIComponent(
      `Hi Optiverse IT Solution, I'd like to book a free consultation.\nName: ${name.trim()}\nPhone/WhatsApp: ${phone.trim()}\nService: ${service}`
    );
    window.open(`https://wa.me/9779803713931?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="book-consultation" className="relative bg-[#bf7a00] py-8 sm:py-12 overflow-hidden">
      {/* 3D Wave Texture Overlay — same as HeaderStrape */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay bg-cover bg-center"
        style={{
          backgroundImage: `url(${waveTexture})`,
        }}
      />
      {/* Darkening tint to restore depth and text contrast */}
      <div className="pointer-events-none absolute inset-0 bg-black/25" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-100 backdrop-blur-sm">
              <Sparkles size={13} /> Free Strategy Session
            </span>

            <h2 className="mt-3 text-2xl font-black leading-tight text-white sm:text-4xl">
              Start Your Transformation from Today
            </h2>

            <p className="mt-2.5 text-sm font-medium text-white/90 sm:text-base max-w-xl">
              Ready to grow your business? Book a free consultation or call our Lalitpur team directly.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="tel:+9779803713931"
                aria-label="Call Optiverse IT Solution"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white bg-transparent px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#bf7a00] sm:text-base"
              >
                <Phone size={16} />
                Call +977 9803713931
              </a>

              <Link
                to="/connect-with-us"
                aria-label="Connect with Optiverse IT Solution"
                className="inline-flex items-center justify-center rounded-xl bg-[#0b3b24] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#082c1b] sm:text-base"
              >
                Connect With Us
              </Link>
            </div>
          </div>

          {/* Right: Crisp High-Contrast Quick Consultation Card */}
          <div className="lg:col-span-6">
            {submitted ? (
              <div className="rounded-2xl border-t-4 border-t-[#166534] bg-white p-6 text-slate-900 shadow-2xl shadow-black/25">
                <div className="flex items-center gap-2.5 text-[#166534] font-extrabold text-lg">
                  <CheckCircle2 size={22} />
                  <span>Consultation Request Ready!</span>
                </div>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  Thank you, <strong className="text-slate-900">{name}</strong>. Our team will reach out shortly on{" "}
                  <strong className="text-slate-900">{phone}</strong> regarding{" "}
                  <strong className="text-slate-900">{service}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3.5 py-2 text-xs font-bold text-[#166534] hover:bg-emerald-100 transition cursor-pointer"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                aria-label="Book a Free Consultation Form"
                className="rounded-2xl border-t-4 border-t-[#166534] bg-white p-5 sm:p-6 shadow-2xl shadow-black/25"
              >
                <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900">
                      Quick Consultation &amp; Callback
                    </h3>
                    <p className="text-xs font-medium text-slate-600">
                      Enter your details and we&apos;ll reply on WhatsApp or call.
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-[#166534] shrink-0">
                    <Clock size={12} /> 15 min reply
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="quick-cta-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1"
                    >
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        size={15}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <input
                        id="quick-cta-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Shrestha"
                        className="w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#166534]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quick-cta-phone"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1"
                    >
                      Phone / WhatsApp
                    </label>
                    <div className="relative">
                      <Phone
                        size={15}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <input
                        id="quick-cta-phone"
                        type="text"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+977 98XXXXXXXX"
                        className="w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#166534]/20"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                  <div className="sm:col-span-7">
                    <label
                      htmlFor="quick-cta-service"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1"
                    >
                      Service Needed
                    </label>
                    <div className="relative">
                      <Briefcase
                        size={15}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                      <select
                        id="quick-cta-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-slate-300 bg-white pl-9 pr-9 py-2.5 text-sm font-semibold text-slate-900 transition focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#166534]/20 cursor-pointer"
                      >
                        <option value="Website Development">Website Development</option>
                        <option value="Digital Marketing & Ads">Digital Marketing &amp; Ads</option>
                        <option value="Social Media Management">Social Media Management</option>
                        <option value="SEO Services">SEO Services</option>
                        <option value="IT Solutions">IT Solutions</option>
                      </select>
                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-5">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#166534] hover:bg-[#14532d] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-950/20 transition cursor-pointer"
                    >
                      Book Free Consultation <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
