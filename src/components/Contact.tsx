"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, CheckCircle2, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaBehance } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string; // honeypot
};

type Errors = Partial<Record<keyof FormValues, string>>;

const INITIAL: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  else if (values.name.trim().length < 2) errors.name = "Name is too short.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  else if (values.subject.trim().length < 3) errors.subject = "Subject is too short.";
  if (!values.message.trim()) errors.message = "Please enter your message.";
  else if (values.message.trim().length < 12) errors.message = "Message is too short (at least 12 characters).";
  return errors;
}

const DETAILS = [
  { icon: Mail, label: "Email", value: "laxmichy0722@gmail.com", href: "mailto:laxmichy0722@gmail.com" },
  { icon: Phone, label: "Phone", value: "9742987676", href: "tel:9742987676" },
  { icon: MapPin, label: "Location", value: "Imadol, Lalitpur", href: null },
];

const SOCIALS = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
  { icon: FaBehance, label: "Behance", href: "https://behance.net" },
];

export default function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const setField = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
          company: values.company,
        }),
      });

      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (!res.ok || !data?.ok) {
        setStatus("error");
        setServerError(data?.error || "Something went wrong. Please try again or email me directly.");
        return;
      }

      setStatus("success");
      setValues(INITIAL);
      setTouched({});
    } catch {
      setStatus("error");
      setServerError("Network error. Please check your connection and try again.");
    }
  };

  const fieldClass = (field: keyof FormValues) =>
    `w-full rounded-xl border bg-[rgba(255,255,255,0.03)] px-4 py-3.5 text-[15px] text-white placeholder:text-[#7e86a8] outline-none transition-all duration-300 focus:border-accent focus:bg-[rgba(167,139,250,0.05)] ${
      errors[field] && touched[field] ? "border-[#e5484d]" : "border-[rgba(255,255,255,0.12)]"
    }`;

  const errorText = (field: keyof FormValues) =>
    errors[field] && touched[field] ? (
      <p className="mt-1.5 text-[12.5px] font-medium text-[#e5484d]" role="alert">
        {errors[field]}
      </p>
    ) : null;

  return (
    <section id="contact" className="relative">
      <div className="section-shell">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              label="CONTACT"
              title={
                <>
                  Have an idea?{" "}
                  <span className="block font-sans text-[0.55em] font-semibold leading-snug tracking-normal text-muted">
                    Let&apos;s build something
                  </span>
                  <span className="accent">great together.</span>
                </>
              }
            />

            <p className="section-copy mt-6">
              Whether you need a brand identity, website, UI/UX design, or a complete digital
              product, let&apos;s turn your idea into reality.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="mailto:laxmichy0722@gmail.com" className="btn btn-primary">
                Start a Project <ArrowRight size={17} />
              </a>
              <a href="mailto:laxmichy0722@gmail.com" className="btn btn-ghost">
                <Mail size={17} /> Email Me
              </a>
            </div>

            <div className="mt-10 flex flex-col gap-4">
              {DETAILS.map((detail, i) => {
                const Icon = detail.icon;
                const content = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.08)] text-accent">
                      <Icon size={18} />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[12px] font-semibold tracking-[0.18em] text-[#6b6e72] uppercase">
                        {detail.label}
                      </span>
                      <span className="mt-0.5 text-[15px] font-medium text-white transition-colors duration-300 group-hover:text-accent">
                        {detail.value}
                      </span>
                    </span>
                  </>
                );
                return (
                  <motion.div
                    key={detail.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="group"
                  >
                    {detail.href ? (
                      <a href={detail.href} className="flex items-center gap-4">
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{content}</div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-9 flex items-center gap-3">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] text-[#A0A0A0] transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent hover:shadow-[0_0_20px_rgba(167,139,250,0.3)]"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="panel relative overflow-hidden p-6 sm:p-9"
          >
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[430px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full border border-[rgba(167,139,250,0.5)] bg-[rgba(167,139,250,0.12)] text-accent shadow-[0_0_40px_rgba(167,139,250,0.35)]"
                  >
                    <CheckCircle2 size={38} strokeWidth={1.6} />
                  </motion.span>
                  <h3 className="mt-6 text-[24px] font-extrabold text-white">Message sent!</h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                    Thank you — your message has been delivered. I&apos;ll get back to you as soon as
                    possible.
                  </p>
                  <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-7 !py-3">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex flex-col gap-5"
                >
                  <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.company}
                      onChange={(e) => setField("company", e.target.value)}
                    />
                  </div>

                  <div>
                    <label htmlFor="name" className="mb-2 block text-[13px] font-semibold text-white">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      required
                      className={fieldClass("name")}
                      value={values.name}
                      onChange={(e) => setField("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      aria-invalid={!!(errors.name && touched.name)}
                    />
                    {errorText("name")}
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-[13px] font-semibold text-white">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      required
                      className={fieldClass("email")}
                      value={values.email}
                      onChange={(e) => setField("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      aria-invalid={!!(errors.email && touched.email)}
                    />
                    {errorText("email")}
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-2 block text-[13px] font-semibold text-white">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="How can I help you?"
                      required
                      className={fieldClass("subject")}
                      value={values.subject}
                      onChange={(e) => setField("subject", e.target.value)}
                      onBlur={() => handleBlur("subject")}
                      aria-invalid={!!(errors.subject && touched.subject)}
                    />
                    {errorText("subject")}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-[13px] font-semibold text-white">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project, timeline and goals..."
                      required
                      className={`${fieldClass("message")} resize-none`}
                      value={values.message}
                      onChange={(e) => setField("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                      aria-invalid={!!(errors.message && touched.message)}
                    />
                    {errorText("message")}
                  </div>

                  {status === "error" && serverError ? (
                    <p className="rounded-xl border border-[#e5484d]/40 bg-[#e5484d]/10 px-4 py-3 text-[13px] font-medium text-[#ff8f93]" role="alert">
                      {serverError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-primary mt-1 w-full disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message <Send size={17} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
