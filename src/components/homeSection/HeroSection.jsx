import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Briefcase,
  PlaneTakeoff,
  BadgeCheck,
  Building2,
} from "lucide-react";
import FeatureSlider from "./FeatureSlider";

const WHATSAPP_NUMBER = "919626096262";

const ACTIVE_DESTINATIONS = [
  {
    country: "Abroad / UAE & Dubai",
    roles: "Construction Helper, Block Mason, Bike Rider",
    openings: "20+ Active",
    tag: "Urgent",
  },
  {
    country: "Abroad / UAE & Dubai",
    roles: "Cyclist, Warehouse Picker, HVAC Technician",
    openings: "85+ Active",
    tag: "Visa Ready",
  },
  {
    country: "Abroad / UAE & Dubai",
    roles: "Electrician, Plumber, Security Guards",
    openings: "50+ Active",
    tag: "Direct Interview",
  },
];

const getWhatsAppUrl = (roles) => {
  const message = `Hello Ornsoar Consultancy,\nI want to apply for the *${roles}* positions in UAE & Dubai. Please share the interview and visa details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-blue-50/70 via-white to-slate-50/60 pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT CONTENT (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Trust Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80">
              <span className="w-2 h-2 rounded-full bg-red-600" />
              <span className="text-xs sm:text-sm font-semibold text-red-600">
                Govt. Registered Overseas Recruitment Consultancy
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-slate-950 tracking-tight leading-[1.13]">
              Build Your Global Career in{" "}
              <span className="text-blue-600">UAE, Dubai & Gulf</span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              We connect skilled professionals directly with verified overseas
              employers. From document attestation to work visa stamping,
              experience a 100% transparent hiring process.
            </p>

            {/* Quick Benefits */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>100% Transparent Process</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
                <span>Direct Employer Interviews</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Fast Visa Stamping</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/job-apply-form"
                className="w-full sm:w-auto px-7 py-3.5 bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-semibold rounded-xl shadow-md shadow-red-600/20 transition-all flex items-center justify-center gap-2 text-sm group"
              >
                <span>Explore Open Vacancies</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-blue-50 active:scale-[0.98] text-blue-700 border border-blue-200 hover:border-blue-400 font-semibold rounded-xl transition-all flex items-center justify-center text-sm"
              >
                <span>Talk to Recruitment Expert</span>
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  1,500+
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Candidates Placed
                </p>
              </div>
              <div className="border-x border-slate-200 px-3 sm:px-5">
                <p className="text-xl sm:text-2xl font-extrabold text-blue-600">
                  98%
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Visa Success Rate
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  40+
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  Verified Employers
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL CARD (5 Cols - Direct WhatsApp Links) */}
          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-blue-950/5 p-5 sm:p-6">
              {/* Top Accent Strip */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 leading-tight">
                      Live Overseas Demands
                    </h2>
                    <p className="text-xs text-slate-500">
                      Updated Weekly • Verified Companies
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                  <BadgeCheck className="w-3.5 h-3.5 text-blue-600" />
                  Verified
                </span>
              </div>

              {/* Destination Rows */}
              <div className="space-y-3">
                {ACTIVE_DESTINATIONS.map((item) => (
                  <a
                    key={item.roles}
                    href={getWhatsAppUrl(item.roles)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-200 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {item.country}
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-red-50 text-red-600 border border-red-100">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{item.roles}</p>
                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-slate-200/60 text-xs">
                      <span className="font-semibold text-blue-600">
                        {item.openings}
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-medium text-slate-600 group-hover:text-red-600 transition-colors">
                        Apply on WhatsApp
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              {/* Bottom Guarantee Strip */}
              <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5 text-xs">
                <div className="flex items-center gap-2 bg-blue-50/70 text-slate-700 px-3 py-2 rounded-xl">
                  <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="font-medium">Accommodation + Food*</span>
                </div>
                <div className="flex items-center gap-2 bg-red-50/70 text-slate-700 px-3 py-2 rounded-xl">
                  <PlaneTakeoff className="w-4 h-4 text-red-600 shrink-0" />
                  <span className="font-medium">15–25 Days Deployment</span>
                </div>
              </div>

              {/* Floating Verified Pill on Top-Right Corner */}
              <div className="hidden sm:flex items-center gap-1.5 absolute -top-3.5 right-6 bg-slate-900 text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-md">
                <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
                <span>100% Legal Work Visa</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Slider Integration */}
        <div className="mt-14 sm:mt-18">
          <FeatureSlider />
        </div>
      </div>
    </section>
  );
}
