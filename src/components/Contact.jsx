import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { portfolioData } from "../data/portfolioData";

export default function Contact() {
  const { personal, contact } = portfolioData;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: contact.inquiryTypes[0],
    message: "",
    honey: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Please enter a message (at least 10 characters).";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) {
      setSubmitError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Ignore automated bot submissions caught by the hidden honeypot field
    if (formData.honey) {
      setSubmitted(true);
      return;
    }

    setErrors({});
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          inquiryType: formData.inquiryType,
          message: formData.message.trim(),
          _subject: `Portfolio Inquiry: ${formData.inquiryType} — ${formData.name.trim()}`,
          _replyto: formData.email.trim(),
          _template: "table",
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === "false" || result.success === false) {
        throw new Error(
          result.message || "Unable to send message right now. Please try direct email."
        );
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err.message || "Network error while sending. Please email directly below."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      inquiryType: contact.inquiryTypes[0],
      message: "",
      honey: "",
    });
    setSubmitError("");
    setSubmitted(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="inline-block font-mono text-xs sm:text-sm font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            05 // Get In Touch
          </span>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
          >
            {contact.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            {contact.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-6 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  Direct Channels
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  {personal.vision}
                </p>
              </div>

              {/* Email Card with Copy */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#0b1222]/85 border border-white/10">
                <a
                  href={personal.socials.email}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-400/25 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400 font-mono">Email</div>
                    <div className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors truncate">
                      {personal.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* LinkedIn Link */}
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-[#0b1222]/85 border border-white/10 hover:border-cyan-400/35 transition-colors group"
              >
                <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-400/25 shrink-0">
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">LinkedIn</div>
                  <div className="text-sm font-medium text-white group-hover:text-sky-300 transition-colors">
                    Connect with Gaurav Erande
                  </div>
                </div>
              </a>

              {/* GitHub Link */}
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-xl bg-[#0b1222]/85 border border-white/10 hover:border-violet-400/35 transition-colors group"
              >
                <div className="p-2.5 rounded-xl bg-violet-500/15 text-violet-300 border border-violet-400/25 shrink-0">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">GitHub</div>
                  <div className="text-sm font-medium text-white group-hover:text-violet-300 transition-colors">
                    Explore Repositories &amp; Code
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.02] border border-white/10 text-xs sm:text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Based in {personal.location} • Remote Worldwide</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 p-6 sm:p-8"
          >
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-10 text-center space-y-4"
              >
                <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Thanks for reaching out,{" "}
                  <span className="text-cyan-300 font-semibold">
                    {formData.name}
                  </span>
                  . Your{" "}
                  <span className="text-violet-300 font-medium">
                    {formData.inquiryType}
                  </span>{" "}
                  message has been delivered to{" "}
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-cyan-300 underline hover:text-cyan-200"
                  >
                    {personal.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Hidden honeypot field for spam protection */}
                <input
                  type="text"
                  name="honey"
                  value={formData.honey}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#0b1222]/90 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? "border-rose-400/60 focus:ring-rose-400/30"
                          : "border-white/15 focus:border-cyan-400/60 focus:ring-cyan-400/20"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-3 rounded-xl bg-[#0b1222]/90 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? "border-rose-400/60 focus:ring-rose-400/30"
                          : "border-white/15 focus:border-cyan-400/60 focus:ring-cyan-400/20"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Inquiry Type */}
                <div>
                  <label
                    htmlFor="contact-inquiry"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Project / Inquiry Type
                  </label>
                  <select
                    id="contact-inquiry"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#0b1222]/90 border border-white/15 text-sm text-white focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                  >
                    {contact.inquiryTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#0b1222]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Project Details / Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project scope, AI requirements, timeline, or collaboration idea..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 rounded-xl bg-[#0b1222]/90 border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all resize-y ${
                      errors.message
                        ? "border-rose-400/60 focus:ring-rose-400/30"
                        : "border-white/15 focus:border-cyan-400/60 focus:ring-cyan-400/20"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/35 text-xs sm:text-sm text-rose-300 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      {submitError}{" "}
                      <a
                        href={`mailto:${personal.email}?subject=${encodeURIComponent(
                          `${formData.inquiryType} - ${formData.name}`
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="underline text-cyan-300 hover:text-cyan-200"
                      >
                        Email directly
                      </a>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_0_24px_rgba(34,211,238,0.28)] hover:shadow-[0_0_32px_rgba(139,92,246,0.4)] transition-all duration-200 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
