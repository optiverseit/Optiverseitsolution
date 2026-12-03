import { useState, useEffect, type FormEvent } from "react";
import { X, CheckCircle2, Send, Loader2, MessageCircle, ShieldCheck } from "lucide-react";
import type { DMPackage } from "../../data/digitalMarketingPackagesData";

interface DMInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPkg: DMPackage | null;
  isGbpAudit?: boolean;
}

export default function DMInquiryModal({
  isOpen,
  onClose,
  selectedPkg,
  isGbpAudit = false,
}: DMInquiryModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrorMsg("");
    }
  }, [isOpen, selectedPkg, isGbpAudit]);

  if (!isOpen) return null;

  const packageTitle = isGbpAudit
    ? "Free GBP & 15-Competitor Marketing Audit"
    : selectedPkg
    ? `${selectedPkg.name} (${selectedPkg.price} ${selectedPkg.billingCycle})`
    : "Digital Marketing & Social Media Package";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      setErrorMsg("Please enter a valid phone / WhatsApp number (+977 - 98********).");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          type: isGbpAudit ? "audit" : "package-inquiry",
          subject: isGbpAudit
            ? `GBP & Marketing Audit Request: ${fullName.trim()} (${phone.trim()})`
            : `Digital Marketing Inquiry: ${packageTitle} - ${fullName.trim()}`,
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          businessName: businessName.trim(),
          packageName: packageTitle,
          packagePrice: selectedPkg?.price || "Free Audit",
          service: "Digital Marketing & Social Media",
          message: message.trim() || "Interested in growing leads, social media & GBP.",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success !== true) {
        throw new Error(data?.message || "Could not send inquiry right now.");
      }
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `${err.message} You can also reach us on WhatsApp.`
          : "Something went wrong."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/9779803713931?text=${encodeURIComponent(
    `Hello Optiverse IT Solution, I am interested in: ${packageTitle}.\nName: ${
      fullName || "Client"
    }\nBusiness: ${businessName || "My Business"}\nPhone: ${phone || "N/A"}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={packageTitle}
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#071c54] via-[#0b2b3c] to-[#166534] px-6 py-5 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-4 top-4 rounded-lg bg-white/10 p-1.5 text-white/80 hover:bg-white/20 hover:text-white transition cursor-pointer"
          >
            <X size={18} />
          </button>
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-300">
            {isGbpAudit ? "Free Consultation & Audit" : "Selected Marketing Plan"}
          </p>
          <h3 className="mt-1 text-lg sm:text-xl font-black leading-snug pr-8">
            {packageTitle}
          </h3>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-[#166534]">
                <CheckCircle2 size={30} />
              </div>
              <h4 className="text-xl font-black text-slate-900">Inquiry Sent Successfully!</h4>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Thank you, <span className="font-bold text-slate-800">{fullName}</span>. Our
                digital marketing &amp; GBP strategists in Jawalakhel, Lalitpur will contact you
                within 24 hours.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white transition"
                >
                  <MessageCircle size={15} /> Chat on WhatsApp Now
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#166534] focus:bg-white focus:ring-2 focus:ring-[#166534]/15"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+977 - 98********"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#166534] focus:bg-white focus:ring-2 focus:ring-[#166534]/15"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Business / Brand Name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Himalayan Treks"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#166534] focus:bg-white focus:ring-2 focus:ring-[#166534]/15"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#166534] focus:bg-white focus:ring-2 focus:ring-[#166534]/15"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  Target Goals / Monthly Ad Budget Notes
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your business goals, target city (Lalitpur/Kathmandu/Bhaktapur/Nepal), or GBP link..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#166534] focus:bg-white focus:ring-2 focus:ring-[#166534]/15"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#166534] hover:bg-[#14532d] py-3 px-4 text-sm font-bold text-white shadow-md transition disabled:opacity-70 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 py-3 px-4 text-sm font-bold text-[#166534] transition"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
              </div>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck size={13} className="text-emerald-600" />
                100% transparent pricing &amp; client-owned ad accounts.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
