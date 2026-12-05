"use client";

import { MapPin, ArrowUpRight, BadgeCheck, Banknote } from "lucide-react";

export default function JobCard({ job, onApply }) {
  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:shadow-xl hover:shadow-blue-950/5 hover:border-blue-300 transition-all duration-200 flex flex-col justify-between overflow-hidden">
      {/* Top Subtle Brand Accent Line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-blue-600 to-red-600 opacity-80 group-hover:opacity-100 transition-opacity"
      />

      <div>
        {/* Top Row: Job Type & Verified Tag */}
        <div className="flex items-center justify-between gap-2 mb-4 pt-1">
          <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
            {job.type || "Full Time"}
          </span>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <BadgeCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>Verified</span>
          </span>
        </div>

        {/* Job Title */}
        <h3 className="text-lg font-bold text-slate-950 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2 mb-3">
          {job.title}
        </h3>

        {/* Location & Optional Salary */}
        <div className="space-y-2 mb-6">
          <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-2 font-medium">
            <MapPin className="w-4 h-4 text-red-600 shrink-0" />
            <span className="truncate">{job.location}</span>
          </p>

          {job.salary && (
            <p className="text-xs sm:text-sm text-slate-700 flex items-center gap-2 font-semibold">
              <Banknote className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="truncate">{job.salary}</span>
            </p>
          )}
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="pt-4 border-t border-slate-100">
        <button
          type="button"
          onClick={() => onApply(job.title)}
          className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white text-sm font-semibold rounded-xl shadow-xs shadow-red-600/15 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>Apply Now</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}
