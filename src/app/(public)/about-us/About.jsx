import Link from "next/link";
import {
  Briefcase,
  Globe,
  Target,
  Eye,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  Award,
  Users,
} from "lucide-react";

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Ethical & Transparent",
    desc: "Clear documentation, genuine offer letters, and zero hidden surprises at any stage.",
    accent: "blue",
  },
  {
    icon: Globe,
    title: "Strong Gulf Network",
    desc: "Direct hiring tie-ups across UAE, Dubai, Qatar, Kuwait, and Saudi Arabia.",
    accent: "red",
  },
  {
    icon: Briefcase,
    title: "Verified Employers Only",
    desc: "Every overseas demand is thoroughly screened before candidate interviews begin.",
    accent: "blue",
  },
  {
    icon: Users,
    title: "End-to-End Guidance",
    desc: "Complete support from trade testing and medicals to visa stamping and departure.",
    accent: "red",
  },
];

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      {/* ================= HERO BANNER ================= */}
      <section className="relative bg-slate-950 text-white border-b-4 border-blue-600 overflow-hidden p-6 lg:p-14">
        <div className="relative text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-5">
            <Award className="w-4 h-4 text-red-500 shrink-0" />
            <span>Ornsoar Consultancy Services Pvt Ltd</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15] max-w-4xl mx-auto">
            Connecting Skilled Talent with{" "}
            <span className="text-blue-500">Verified Global Employers</span>
          </h1>

          <p className="mt-5 text-sm sm:text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Your trusted partner for secure, legal, and transparent overseas
            career opportunities across the UAE, Dubai, and the Middle East.
          </p>

          {/* Compact Trust Metrics Strip */}
          <div className="mt-10 pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white">
                1,500+
              </p>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                Candidates Deployed
              </p>
            </div>
            <div className="border-x border-slate-800 px-3">
              <p className="text-2xl sm:text-3xl font-extrabold text-blue-500">
                98%
              </p>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                Visa Approval Rate
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white">
                40+
              </p>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
                Overseas Partners
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="p-6 lg:p-14">
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative (7 Cols) */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-red-600">
              Who We Are
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
              A Reliable Bridge Between Indian Talent &{" "}
              <span className="text-blue-600">International Careers</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              <strong className="font-semibold text-slate-900">
                Ornsoar Consultancy Services Pvt Ltd
              </strong>{" "}
              is a dedicated overseas recruitment agency helping hardworking
              candidates secure reliable employment in the UAE, Dubai, Qatar,
              Kuwait, and Saudi Arabia.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              From warehouse, logistics, and construction trades to technical
              and hospitality roles, our recruitment team works directly with
              verified employers so every candidate gets genuine job terms, fair
              wages, and smooth onboarding.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm font-semibold text-slate-800">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Direct Employer Tie-ups
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-red-600" />
                100% Legal Work Visas
              </span>
            </div>
          </div>

          {/* Right Highlight Card (5 Cols) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-950 text-base sm:text-lg">
                  Global Reach
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                  Active recruitment pipelines across major Gulf hubs including
                  Dubai, Abu Dhabi, Doha, and Riyadh.
                </p>
              </div>
            </div>

            <div className="h-px bg-slate-200/80" />

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-950 text-base sm:text-lg">
                  Verified Employers
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                  Direct client interviews and verified demand letters with
                  complete transparency on salary and benefits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="bg-slate-50/90 border-y border-slate-200/70 p-6 lg:p-14">
        <div className="">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Our Purpose
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1">
              Driven by Trust & Career Growth
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Mission */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs border-t-4 border-t-blue-600">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">
                Our Mission
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To empower skilled professionals by providing ethical,
                transparent, and efficient overseas job placements—bridging the
                gap between Indian talent and global opportunities while
                ensuring candidate safety and long-term growth.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-xs border-t-4 border-t-red-600">
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mb-3">
                Our Vision
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To become a globally recognized overseas recruitment consultancy
                known for integrity, quality placements, and lasting
                partnerships with both candidates and international employers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="p-6 lg:p-14">
        <div className="">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Why Ornsoar
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mt-1">
              What Sets Our Recruitment Process Apart
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((item) => {
              const Icon = item.icon;
              const isBlue = item.accent === "blue";
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-300 transition-colors"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                      isBlue
                        ? "bg-blue-50 text-blue-600"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA BANNER ================= */}
      <section className="p-6 lg:p-14">
        <div className="mx-auto bg-slate-950 rounded-3xl p-8 sm:p-12 text-center text-white border-b-4 border-red-600 relative overflow-hidden">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Start Your Global Career?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Explore verified overseas job opportunities today or speak directly
            with our recruitment specialists.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/jobs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-7 py-3.5 rounded-xl shadow-md shadow-red-600/20 transition-colors text-sm"
            >
              <span>Explore Open Jobs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="tel:+919626096262"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold px-7 py-3.5 rounded-xl transition-colors text-sm"
            >
              <PhoneCall className="w-4 h-4 text-blue-400" />
              <span>Call HR Desk</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
