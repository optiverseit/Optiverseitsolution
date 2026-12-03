import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ChevronDown,
  Loader2,
  CheckCircle2,
  AlertCircle,
  User,
  Briefcase,
  MessageSquare,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BUSINESS_ENTITY } from "../../data/businessEntity";

type FieldErrors = {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
};

/**
 * Formats Nepali mobile numbers into `+977 - 98XXXXXXXX` while preserving valid international formats.
 */
function formatNepalPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("977") && digits.length === 13) {
    return `+977 - ${digits.slice(3)}`;
  }
  if ((digits.startsWith("98") || digits.startsWith("97")) && digits.length === 10) {
    return `+977 - ${digits}`;
  }
  return raw.trim();
}

export default function ContactSection() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Select a service...");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const formMountedAt = useRef(Date.now());

  const options = [
    "Website Development",
    "Hotel Website Service",
    "SEO",
    "Digital Marketing",
    "Video Production",
    "Video Editing",
    "Graphics Design",
    "Social Media Management",
    "Advertising",
    "IT Technical Service",
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        event.target instanceof Node &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (option: string) => {
    setSelected(option);
    setOpen(false);
    setFieldErrors((prev) => ({ ...prev, service: undefined }));
  };

  const handlePhoneBlur = () => {
    if (phone.trim()) {
      setPhone(formatNepalPhone(phone));
    }
  };

  const validateForm = (): boolean => {
    const errors: FieldErrors = {};

    const cleanName = fullName.trim();
    if (!cleanName || cleanName.length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    } else if (!/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      errors.fullName = "Name should only contain letters and spaces.";
    }

    const cleanEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    const digitsOnly = phone.replace(/\D/g, "");
    const localDigits = digitsOnly.startsWith("977") ? digitsOnly.slice(3) : digitsOnly;
    if (!digitsOnly) {
      errors.phone = "Please enter your phone number (e.g. +977 - 98********).";
    } else if (digitsOnly.startsWith("977") && localDigits.length !== 10 && localDigits.length !== 9) {
      errors.phone = "Please enter a valid Nepal number (+977 - 98********).";
    } else if ((localDigits.startsWith("98") || localDigits.startsWith("97")) && localDigits.length !== 10) {
      errors.phone = "Nepali mobile numbers must be 10 digits (+977 - 98********).";
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.phone = "Please enter a valid phone number (e.g. +977 - 98********).";
    }

    if (selected === "Select a service...") {
      errors.service = "Please choose a service you are interested in.";
    }

    const cleanMsg = message.trim();
    if (!cleanMsg || cleanMsg.length < 10) {
      errors.message = "Please share a brief overview of your project (min. 10 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");
    setSubmitSuccess(false);

    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    // Honeypot bot trap
    const honeypot = formData.get("company_website_url_hp");
    if (honeypot && String(honeypot).trim() !== "") {
      setSubmitSuccess(true);
      return;
    }

    // Sub-1.2s bot velocity check
    if (Date.now() - formMountedAt.current < 1200) {
      setFormError("Please take a moment to review your details before submitting.");
      return;
    }

    if (!validateForm()) {
      setFormError("Please fix the highlighted fields above before sending.");
      return;
    }

    const formattedPhone = formatNepalPhone(phone);
    setPhone(formattedPhone);
    setIsSubmitting(true);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          type: "contact",
          fullName: fullName.trim(),
          email: email.trim(),
          phone: formattedPhone,
          service: selected,
          message: message.trim(),
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      const result = await response.json().catch(() => ({}));
      const isOk = response.ok && result?.success === true;

      if (!isOk) {
        throw new Error(
          result?.message || "Unable to deliver your message right now."
        );
      }

      setSubmitSuccess(true);
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setSelected("Select a service...");
      setFieldErrors({});
      formElement.reset();
    } catch (err) {
      const errMsg =
        err instanceof Error && err.name === "AbortError"
          ? "Request timed out. Please check your connection or contact us via WhatsApp/Email."
          : err instanceof Error
          ? err.message
          : "Something went wrong while sending your message.";
      setFormError(
        `${errMsg} You can also email us directly at ${BUSINESS_ENTITY.email}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-white px-3 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1200px] rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 p-5 sm:p-8 lg:p-12 shadow-[0_24px_70px_-15px_rgba(2,13,10,0.12)]">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 items-start">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 border border-emerald-200 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#166534]">
              Connect With Us
            </span>

            <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl leading-[1.15]">
              Ready to Build <br />
              Something{" "}
              <span className="text-[#166534]">Great?</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Free 30-minute consultation. No pushy sales — just a real
              conversation about your project and whether we’re the right fit.
            </p>

            <div className="mt-7 space-y-4 text-sm font-medium text-slate-700">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-[#166534] shadow-2xs">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Office Location
                  </p>
                  <a
                    href={BUSINESS_ENTITY.gbp.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-800 hover:text-[#166534] transition"
                  >
                    {BUSINESS_ENTITY.address.fullDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-[#166534] shadow-2xs">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS_ENTITY.email}`}
                    className="break-all text-slate-800 transition hover:text-[#166534]"
                  >
                    {BUSINESS_ENTITY.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-[#166534] shadow-2xs">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Phone / WhatsApp
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <a
                      href={`tel:${BUSINESS_ENTITY.telephonePrimaryHref}`}
                      className="whitespace-nowrap text-slate-800 transition hover:text-[#166534]"
                    >
                      +977 - 9803713931
                    </a>
                    <span className="text-slate-300">|</span>
                    <a
                      href={`tel:${BUSINESS_ENTITY.telephoneSecondaryHref}`}
                      className="whitespace-nowrap text-slate-800 transition hover:text-[#166534]"
                    >
                      +977 - 9824790012
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-[#166534] shadow-2xs">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Hours & Response
                  </p>
                  <p className="text-slate-800">
                    {BUSINESS_ENTITY.openingHours.display} • Replies within 24 hrs
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-7 shadow-sm">
            <form className="space-y-4" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="mb-1.5 block text-xs font-bold text-slate-700"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="contact-fullName"
                      type="text"
                      name="fullName"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (fieldErrors.fullName) {
                          setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder="Your full name"
                      className={`w-full rounded-xl border bg-slate-50/60 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:bg-white focus:ring-2 ${
                        fieldErrors.fullName
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                          : "border-slate-200 focus:border-[#166534] focus:ring-[#166534]/15"
                      }`}
                    />
                  </div>
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-[11px] font-semibold text-red-600">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-bold text-slate-700"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="you@company.com"
                      className={`w-full rounded-xl border bg-slate-50/60 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:bg-white focus:ring-2 ${
                        fieldErrors.email
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                          : "border-slate-200 focus:border-[#166534] focus:ring-[#166534]/15"
                      }`}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p className="mt-1 text-[11px] font-semibold text-red-600">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-bold text-slate-700"
                  >
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (fieldErrors.phone) {
                          setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      onBlur={handlePhoneBlur}
                      placeholder="+977 - 98********"
                      className={`w-full rounded-xl border bg-slate-50/60 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:bg-white focus:ring-2 ${
                        fieldErrors.phone
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                          : "border-slate-200 focus:border-[#166534] focus:ring-[#166534]/15"
                      }`}
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p className="mt-1 text-[11px] font-semibold text-red-600">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                {/* Service Select */}
                <div className="relative w-full" ref={dropdownRef}>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    Service Needed <span className="text-red-500">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className={`flex w-full items-center justify-between rounded-xl border bg-slate-50/60 pl-10 pr-4 py-2.5 text-left text-sm outline-none transition focus:bg-white focus:ring-2 relative ${
                      fieldErrors.service
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                        : open
                        ? "border-[#166534] bg-white ring-2 ring-[#166534]/15"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <Briefcase
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <span
                      className={
                        selected === "Select a service..."
                          ? "text-slate-400 truncate"
                          : "text-slate-900 font-medium truncate"
                      }
                    >
                      {selected}
                    </span>

                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-slate-500 transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <input
                    type="hidden"
                    name="service"
                    value={selected === "Select a service..." ? "" : selected}
                  />

                  {open && (
                    <div className="absolute left-0 top-full z-50 mt-1.5 max-h-60 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
                      {options.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelect(opt)}
                          className={`block w-full cursor-pointer px-4 py-2.5 text-left text-sm transition ${
                            selected === opt
                              ? "bg-emerald-50 font-semibold text-[#166534]"
                              : "text-slate-700 hover:bg-emerald-50/60 hover:text-[#166534]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {fieldErrors.service && (
                    <p className="mt-1 text-[11px] font-semibold text-red-600">
                      {fieldErrors.service}
                    </p>
                  )}
                </div>
              </div>

              {/* Project Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold text-slate-700"
                >
                  Project Details <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <MessageSquare
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-3.5 text-slate-400"
                  />
                  <textarea
                    id="contact-message"
                    rows={4}
                    name="message"
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) {
                        setFieldErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Tell us about your project, goals, or timeline..."
                    className={`w-full rounded-xl border bg-slate-50/60 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:bg-white focus:ring-2 ${
                      fieldErrors.message
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                        : "border-slate-200 focus:border-[#166534] focus:ring-[#166534]/15"
                    }`}
                  />
                </div>
                {fieldErrors.message && (
                  <p className="mt-1 text-[11px] font-semibold text-red-600">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Honeypot bot trap */}
              <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
                <label htmlFor="company_website_url_hp">Please leave this field empty</label>
                <input
                  type="text"
                  id="company_website_url_hp"
                  name="company_website_url_hp"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {formError && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                  <AlertCircle size={15} className="mt-0.5 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {submitSuccess && (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs font-semibold text-[#166534]">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  <span>
                    Thank you! Your message has been sent to our team in Jawalakhel, Lalitpur. We will respond within 24 hours.
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#166534] py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-950/15 transition hover:bg-[#14532d] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <span>Send Message →</span>
                )}
              </button>

              <p className="text-center text-xs text-slate-500">
                Your information is never shared. We respond within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
