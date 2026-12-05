import {
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
  Clock,
  FileText,
  PlaneTakeoff,
} from "lucide-react";
import JobApplicationForm from "./JobApplicationForm";

export const metadata = {
  title: "Apply for Overseas Jobs in UAE, Dubai & Gulf | Ornsoar Consultancy",
  description:
    "Submit your overseas job application with Ornsoar Consultancy Services Pvt Ltd. Direct recruitment for UAE, Dubai, Kuwait, Qatar & Saudi Arabia with 100% transparent visa assistance.",
  keywords: [
    "overseas job application",
    "Dubai jobs from India",
    "UAE recruitment consultancy",
    "Gulf jobs apply online",
    "Ornsoar Consultancy jobs",
  ],
};

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "100% Verified Employers",
    desc: "Direct recruitment with trusted Gulf & UAE companies.",
  },
  {
    icon: FileText,
    title: "Complete Visa & Documentation",
    desc: "End-to-end support from offer letter to visa stamping.",
  },
  {
    icon: Clock,
    title: "24-Hour HR Response",
    desc: "Our recruitment desk reviews your profile on priority.",
  },
];

export default function JobApplyPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50/60 via-slate-50 to-white p-6 lg:p-14">
      <div className="mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: SEO Content & Trust Panel (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-red-600 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-red-600" />
              <span>Official Overseas Recruitment Portal</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-[1.15]">
              Apply for Verified{" "}
              <span className="text-blue-600">Abroad Jobs</span> in UAE & Gulf
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Take the next step in your international career with{" "}
              <strong className="font-semibold text-slate-800">
                Ornsoar Consultancy Services Pvt Ltd
              </strong>
              . Fill out your application form to connect directly with our HR
              team for upcoming interviews in Dubai, UAE, Kuwait, Qatar, and
              Saudi Arabia.
            </p>

            {/* Key Value Points */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4 shadow-xs">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Direct Helpline Card */}
            <div className="bg-slate-950 text-white rounded-2xl p-5 border-l-4 border-red-600 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400 font-medium">
                  Need help filling the form?
                </p>
                <p className="text-sm font-bold mt-0.5">
                  Speak with our HR Desk
                </p>
              </div>
              <a
                href="tel:+919626096262"
                className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Right Column: Centered Executive Form (7 Cols) */}
          <div className="lg:col-span-7">
            <JobApplicationForm />
          </div>
        </div>

        {/* Bottom SEO Content Section (Lightweight, Static HTML for Search Engines) */}
        <section className="mt-16 pt-10 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/70">
            <div className="flex items-center gap-2 text-blue-600 font-bold mb-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <h3>Eligibility & Documents</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Candidates applying for Gulf and UAE positions should hold a valid
              Indian passport (ECR/ECNR), updated resume/CV, and relevant trade
              or work experience certificates.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/70">
            <div className="flex items-center gap-2 text-red-600 font-bold mb-2">
              <PlaneTakeoff className="w-4 h-4 shrink-0" />
              <h3>Popular Hiring Categories</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We regularly recruit for Construction Helpers, Masons, Bike
              Riders, Warehouse Pickers, HVAC Technicians, Electricians,
              Plumbers, Drivers, and Security Guards.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/70">
            <div className="flex items-center gap-2 text-blue-600 font-bold mb-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <h3>Zero-Confusion Process</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Once you submit your application, our HR team verifies your trade
              details, schedules your client interview, and guides you through
              medical and employment visa formalities.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
