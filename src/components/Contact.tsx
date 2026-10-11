"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaBehance } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

type FormValues = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

type Errors = Partial<Record<keyof FormValues, string>>;

const INITIAL: FormValues = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  message: "",
};

const PROJECT_TYPES = [
  "Branding",
  "Graphic Design",
  "UI/UX Design",
  "Website",
  "Full-Stack Development",
  "E-Commerce",
  "Other",
];

const BUDGETS = ["Under $500", "$500–$1,000", "$1,000–$2,500", "$2,500+"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  else if (values.name.trim().length < 2) errors.name = "Name is too short.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(values.email)) errors.email = "Enter a valid email address.";
  if (!values.projectType) errors.projectType = "Select a project type.";
  if (!values.budget) errors.budget = "Select a budget range.";
  if (!values.message.trim()) errors.message = "Please tell me about your project.";
  else if (values.message.trim().length < 12) errors.message = "Message is too short.";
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
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const setField = (field: keyof FormValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field]) {
      setErrors(validate({ ...values, [field]: value }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, projectType: true, budget: true, message: true });
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    window.setTimeout(() => {
      setStatus("success");
      setValues(INITIAL);
      setTouched({});
    }, 900);
  };

  const fieldClass = (field: keyof FormValues) =>
    `w-full rounded-xl border bg-[rgba(255,255,255,0.03)] px-4 py-3.5 text-[15px] text-white placeholder:text-[#5f6165] outline-none transition-all duration-300 focus:border-accent focus:bg-[rgba(255,101,0,0.05)] ${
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
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[rgba(255,101,0,0.3)] bg-[rgba(255,101,0,0.08)] text-accent">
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
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] text-[#A0A0A0] transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent hover:shadow-[0_0_20px_rgba(255,101,0,0.3)]"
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
                    className="flex h-20 w-20 items-center justify-center rounded-full border border-[rgba(255,101,0,0.5)] bg-[rgba(255,101,0,0.12)] text-accent shadow-[0_0_40px_rgba(255,101,0,0.35)]"
                  >
                    <CheckCircle2 size={38} strokeWidth={1.6} />
                  </motion.span>
                  <h3 className="mt-6 text-[24px] font-extrabold text-white">
                    Project inquiry sent!
                  </h3>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
                    Thank you — your message is on its way. I&apos;ll get back to you within 24
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="btn btn-ghost mt-7 !py-3"
                  >
                    Send another inquiry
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
                      className={fieldClass("name")}
                      value={values.name}
                      onChange={(e) => setField("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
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
                      placeholder="you@company.com"
                      className={fieldClass("email")}
                      value={values.email}
                      onChange={(e) => setField("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                    />
                    {errorText("email")}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="projectType"
                        className="mb-2 block text-[13px] font-semibold text-white"
                      >
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        className={`${fieldClass("projectType")}`}
                        value={values.projectType}
                        onChange={(e) => setField("projectType", e.target.value)}
                        onBlur={() => handleBlur("projectType")}
                      >
                        <option value="" className="bg-card">
                          Select type
                        </option>
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-card">
                            {type}
                          </option>
                        ))}
                      </select>
                      {errorText("projectType")}
                    </div>

                    <div>
                      <label htmlFor="budget" className="mb-2 block text-[13px] font-semibold text-white">
                        Budget
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        className={`${fieldClass("budget")}`}
                        value={values.budget}
                        onChange={(e) => setField("budget", e.target.value)}
                        onBlur={() => handleBlur("budget")}
                      >
                        <option value="" className="bg-card">
                          Select budget
                        </option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b} className="bg-card">
                            {b}
                          </option>
                        ))}
                      </select>
                      {errorText("budget")}
                    </div>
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
                      className={`${fieldClass("message")} resize-none`}
                      value={values.message}
                      onChange={(e) => setField("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                    />
                    {errorText("message")}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn btn-primary mt-1 w-full disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Project Inquiry <Send size={17} />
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