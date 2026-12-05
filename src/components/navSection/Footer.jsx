import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import WhatsappSticky from "./WhatsappSticky";

const QUICK_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Apply Job", href: "/jobs" },
  { name: "Contact Us", href: "/contact-us" },
];

const DESTINATIONS = [
  { name: "Jobs in Dubai (UAE)", href: "/jobs" },
  { name: "Jobs in Kuwait", href: "/jobs" },
  { name: "Jobs in Qatar", href: "/jobs" },
  { name: "Jobs in Saudi Arabia", href: "/jobs" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 mt-20 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* 1. Brand Info & Registration */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block bg-white px-3 py-2 rounded-xl"
            >
              <Image
                src="/logo.png"
                alt="Ornsoar Consultancy Services Pvt Ltd"
                width={130}
                height={46}
                className="h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed">
              Verified overseas job opportunities and end-to-end recruitment
              solutions connecting skilled professionals with trusted global
              employers.
            </p>

            {/* Registration Number Badge (Example) */}
            <div className="inline-flex items-center gap-2 bg-blue-950/80 border border-blue-800/60 text-blue-200 px-3 py-2 rounded-lg text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
              <span>Regd. No: U74999DL2026PTC000000</span>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-red-600 rounded-full" />
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Overseas Hiring */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-blue-600 rounded-full" />
              Overseas Hiring
            </h3>
            <ul className="space-y-2.5 text-sm">
              {DESTINATIONS.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact & CTA */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-red-600 rounded-full" />
              Contact Us
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <a
                href="tel:+919626096262"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                <span>+91 96260 96262</span>
              </a>

              <a
                href="mailto:hr@ornsoar.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>hr@ornsoar.com</span>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>Connaught Place, New Delhi, India</span>
              </div>
            </div>

            <Link
              href="/jobs"
              className="mt-5 inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              <span>Explore Open Jobs</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Ornsoar Consultancy Services Pvt Ltd.
            All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-slate-300 transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

      <WhatsappSticky />
    </footer>
  );
}
