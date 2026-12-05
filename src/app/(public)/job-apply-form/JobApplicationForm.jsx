"use client";

import { useState, useEffect } from "react";
import { Send, ShieldCheck, User, Briefcase, CheckCircle2 } from "lucide-react";
import {
  JOBS_LIST,
  INDIAN_STATES,
  AGE_GROUPS,
} from "../../../components/homeSection/job-home/jobsData";

const INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50/60 focus:bg-white text-slate-900 text-base sm:text-sm placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 outline-none transition-all";

export default function JobApplicationForm({ selectedJob }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    ageGroup: "",
    jobPosition: "",
    address: "",
  });

  useEffect(() => {
    if (selectedJob?.title) {
      setFormData((prev) => ({ ...prev, jobPosition: selectedJob.title }));
    }
  }, [selectedJob]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const targetNumber = "919626096262";
    const message = `*--- New Job Application ---*
*Position:* ${formData.jobPosition}
*Name:* ${formData.name.trim()}
*Phone:* ${formData.phone.trim()}
*Email:* ${formData.email.trim()}
*Age Group:* ${formData.ageGroup}
*State:* ${formData.state}
*Address:* ${formData.address.trim()}`;

    const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      id="apply-form"
      className="scroll-mt-24 w-full bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-blue-950/5 overflow-hidden"
    >
      {/* Top Header */}
      <div className="bg-slate-950 px-5 sm:px-8 py-5 border-b-4 border-blue-600 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Abroad Career Application
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Complete the form below to send your profile directly to HR
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-blue-600/20 text-blue-300 border border-blue-500/30 px-3 py-1.5 rounded-full shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
          <span>Direct HR</span>
        </span>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-6">
        {/* Section 1: Candidate Details */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 border-b border-slate-100 pb-2">
            <User className="w-3.5 h-3.5" />
            <span>1. Candidate Information</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="applicant-name"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Full Name (As per Passport){" "}
                <span className="text-red-600">*</span>
              </label>
              <input
                id="applicant-name"
                type="text"
                name="name"
                autoComplete="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. David"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="applicant-phone"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                WhatsApp / Mobile Number <span className="text-red-600">*</span>
              </label>
              <input
                id="applicant-phone"
                type="tel"
                name="phone"
                inputMode="numeric"
                autoComplete="tel-national"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="applicant-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id="applicant-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="applicant-age"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Current Age <span className="text-red-600">*</span>
              </label>
              <select
                id="applicant-age"
                name="ageGroup"
                required
                value={formData.ageGroup}
                onChange={handleChange}
                className={INPUT_CLASS}
              >
                <option value="">-- Select Age Range --</option>
                {AGE_GROUPS.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Role & Address */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 border-b border-slate-100 pb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>2. Preferred Role & Location</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="applicant-job"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Select Job Position <span className="text-red-600">*</span>
              </label>
              <select
                id="applicant-job"
                name="jobPosition"
                required
                value={formData.jobPosition}
                onChange={handleChange}
                className={INPUT_CLASS}
              >
                <option value="">-- Choose Position --</option>
                {JOBS_LIST.map((job) => (
                  <option key={job.id} value={job.title}>
                    {job.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="applicant-state"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Home State <span className="text-red-600">*</span>
              </label>
              <select
                id="applicant-state"
                name="state"
                required
                value={formData.state}
                onChange={handleChange}
                className={INPUT_CLASS}
              >
                <option value="">-- Select Indian State --</option>
                {INDIAN_STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="applicant-address"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Full Address <span className="text-red-600">*</span>
            </label>
            <textarea
              id="applicant-address"
              name="address"
              autoComplete="street-address"
              required
              rows={2}
              value={formData.address}
              onChange={handleChange}
              placeholder="House / Village, District, City, Pincode"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        {/* Submit CTA */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-3.5 px-6 bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-semibold rounded-xl shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Submit Application </span>
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 mt-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>
              Instant submission • No registration fee required to apply
            </span>
          </div>
        </div>
      </form>
    </div>
  );
}
