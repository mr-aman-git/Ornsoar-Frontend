"use client";

import { useState, useMemo } from "react";
import {
  Briefcase,
  Search,
  ShieldCheck,
  MapPin,
  MessageCircle,
  PhoneCall,
  X,
} from "lucide-react";
import JobCard from "./JobCard";
import { JOBS_LIST } from "./jobsData";

const COUNTRY_FILTERS = ["All", "UAE", "Dubai", "Kuwait", "Qatar", "Saudi"];

export default function JobPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCountry, setActiveCountry] = useState("All");

  // Instant zero-lag filtering
  const filteredJobs = useMemo(() => {
    return JOBS_LIST.filter((job) => {
      const searchableText = [
        job.title,
        job.location,
        job.country,
        job.category,
        job.company,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        searchQuery.trim().toLowerCase(),
      );
      const matchesCountry =
        activeCountry === "All" ||
        searchableText.includes(activeCountry.toLowerCase());

      return matchesSearch && matchesCountry;
    });
  }, [searchQuery, activeCountry]);

  // Direct WhatsApp Apply (Bina form ke instant conversion)
  const handleApplyClick = (jobTitle) => {
    const targetNumber = "919626096262";
    const message = `Hello Ornsoar Consultancy,\nI want to apply for the *${jobTitle}* position abroad. Please share the interview and visa details.`;
    const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(
      message,
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-slate-50 pt-20">
      {/* Top Premium Banner */}
      <section className="relative bg-slate-950 text-white border-b-4 border-blue-600 overflow-hidden">
        <div className="relative p-6 lg:p-12">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
              <span>100% Verified Overseas Recruitment</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
              Explore Verified{" "}
              <span className="text-blue-500">Abroad Jobs</span> & Gulf Openings
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Direct employer hiring across UAE, Dubai, Kuwait, Qatar, and Saudi
              Arabia. Select a position below to connect directly with our HR
              team.
            </p>
          </div>

          {/* Search & Location Filter Bar */}
          <div className="mt-8 bg-white p-2 sm:p-2.5 rounded-2xl shadow-xl shadow-black/20 flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1 flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search job role, trade, or location..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 text-slate-900 text-base sm:text-sm placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-blue-600/20 outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Country Filter Pills (Horizontal Scroll on Mobile) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
              {COUNTRY_FILTERS.map((country) => {
                const isActive = activeCountry === country;
                return (
                  <button
                    key={country}
                    type="button"
                    onClick={() => setActiveCountry(country)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? "bg-blue-600 text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    {country}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Jobs Listing Section */}
      <section className="p-6 lg:p-12">
        {/* Results Count Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600/10 text-blue-600 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Available Positions ({filteredJobs.length})
              </h2>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-red-600" />
            <span>Fast Visa & Direct Interview</span>
          </div>
        </div>

        {/* Job Cards Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} onApply={handleApplyClick} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-10 text-center max-w-lg mx-auto my-6">
            <p className="text-base font-bold text-slate-900">
              No matching jobs found
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Try clearing your search filter or contact our HR team directly
              for upcoming vacancies.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCountry("All");
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Direct HR Help CTA Card */}
        <div className="mt-14 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-red-600">
              Direct HR Desk
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-950">
              Looking for a specific trade or Gulf vacancy?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Share your passport/CV details with our recruitment team on
              WhatsApp and get matched with verified overseas employers.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <a
              href="https://wa.me/919626096262?text=Hello%20Ornsoar%20Consultancy,%20I%20am%20looking%20for%20an%20abroad%20job%20opportunity."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-sm shadow-red-600/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="tel:+919626096262"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm font-semibold transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call HR</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
