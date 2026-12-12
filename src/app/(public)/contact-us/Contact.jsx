"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ShieldCheck,
  Clock,
  MessageCircle,
  Headphones,
} from "lucide-react";

const INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white text-slate-900 text-base sm:text-sm placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 outline-none transition-all";

const WHATSAPP_NUMBER = "919626096262";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Overseas Job Inquiry",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text =
      `Hello Ornsoar Consultancy,\n\n` +
      `I am visiting *ornsoar.com* and would like to connect regarding *${form.subject}*.\n\n` +
      `*Contact Details:*\n` +
      `*Name:* ${form.name.trim()}\n` +
      `*Phone:* ${form.phone.trim()}\n` +
      `*Email:* ${form.email.trim()}\n\n` +
      `*Message:* ${form.message.trim()}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      text,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="w-full bg-slate-50 pt-20">
      {/* ================= HERO BANNER ================= */}
      <section className="relative">
        <div className="relative mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 text-red-600 text-xs font-semibold mb-4">
            <Headphones className="w-4 h-4 text-red-500 shrink-0" />
            <span>24/7 Candidate & Employer Support</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
            Get in <span className="text-blue-500">Touch</span> with Our{" "}
            <span className="text-red-500">HR Desk</span>
          </h1>

          <p className="mt-4 text-md md:text-xl max-w-4xl mx-auto leading-relaxed">
            Have questions about overseas job vacancies, interview schedules, or
            UAE & Gulf visa processing? Reach out directly to our recruitment
            specialists.
          </p>
        </div>
      </section>

      {/* ================= MAIN CONTACT SECTION ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: CONTACT INFO CARDS (5 Cols) */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                  Direct Channels
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 mt-1">
                  Contact Information
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Connect with us via phone, email, or WhatsApp for priority
                  guidance.
                </p>
              </div>

              <div className="space-y-4">
                {/* Phone */}
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 hover:bg-blue-50/70 border border-slate-100 hover:border-blue-200 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Phone / Helpline
                    </p>
                    <p className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      +91 96260 96262
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:hr@ornsoar.com"
                  className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 hover:bg-red-50/60 border border-slate-100 hover:border-red-200 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 font-medium">
                      Official Email
                    </p>
                    <p className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors break-all">
                      hr@ornsoar.com
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Headquarters
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      India (Pan-India Recruitment Support)
                    </p>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">
                      Working Hours
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      Mon – Sat: 10:00 AM – 7:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Quick Card */}
            <div className="bg-slate-950 text-white rounded-3xl p-6 border-l-4 border-red-600 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400 font-medium">
                  Faster Response on WhatsApp
                </p>
                <p className="text-sm sm:text-base font-bold mt-0.5">
                  Chat Directly with HR
                </p>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello Ornsoar Consultancy, I need guidance regarding overseas job opportunities.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* RIGHT: EXECUTIVE INQUIRY FORM (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-blue-950/5 overflow-hidden">
              {/* Form Top Bar */}
              <div className="bg-slate-950 px-5 sm:px-8 py-5 border-b-4 border-blue-600 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    Send Us a Message
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Fill out your inquiry and our team will respond shortly
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold bg-blue-600/20 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-full shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
                  <span>Priority Desk</span>
                </span>
              </div>

              {/* Form Fields */}
              <form
                onSubmit={handleSubmit}
                className="p-5 sm:p-8 space-y-4 sm:space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Aman Sharma"
                      required
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      WhatsApp / Phone Number{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      required
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      required
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className={INPUT_CLASS}
                    >
                      <option value="Overseas Job Inquiry">
                        Overseas Job Inquiry
                      </option>
                      <option value="Visa & Documentation">
                        Visa & Documentation
                      </option>
                      <option value="Employer / Hiring Partnership">
                        Employer / Hiring Partnership
                      </option>
                      <option value="General Support">General Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Your Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your preferred job role, trade experience, or query..."
                    required
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-semibold shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry via WhatsApp</span>
                  </button>
                  <p className="text-[11px] text-center text-slate-400 mt-2.5">
                    Your inquiry opens directly in WhatsApp for quick HR
                    assistance.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
