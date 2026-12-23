import {
  Phone,
  MapPin,
  MessageCircle,
  Globe2,
  ArrowUpRight,
} from 'lucide-react';
import { BUSINESS_INFO, COURSE_CATEGORIES, VENDOR_FILTERS } from '../data/surkioData';

export default function Footer({ onSelectCategory, onSelectVendor, onOpenConsult }) {
  const scrollToPrograms = () => {
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-surkio-obsidian text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl overflow-hidden bg-black border border-white/15 p-0.5 flex items-center justify-center">
                <img
                  src="/logo.jpg"
                  alt="Surkio Worldwide"
                  className="h-full w-full object-contain rounded-lg"
                />
              </div>
              <div>
                <span className="block text-xl font-extrabold text-white tracking-tight">
                  Surk<span className="text-surkio-lime">i</span>o
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.26em] text-surkio-sky uppercase">
                  Worldwide
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed font-body">
              Global online IT &amp; Management certification academy delivering personalized
              One-on-One coaching, live interactive batches, and full certification assistance
              from Delhi, India to learners across the US, UK, Canada, UAE, and worldwide.
            </p>

            <div className="space-y-2 text-xs sm:text-sm pt-1">
              <p className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-surkio-lime shrink-0" />
                Delhi, India (Global Online Delivery)
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition"
              >
                <Phone className="w-4 h-4 text-surkio-sky shrink-0" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-surkio-lime transition"
              >
                <MessageCircle className="w-4 h-4 text-surkio-lime shrink-0" />
                WhatsApp: {BUSINESS_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Vendors */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Vendors
            </h4>
            <ul className="space-y-2.5 text-sm">
              {VENDOR_FILTERS.filter((v) => v !== 'All Vendors').map((vendor) => (
                <li key={vendor}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectVendor(vendor);
                      scrollToPrograms();
                    }}
                    className="hover:text-surkio-lime transition text-left"
                  >
                    {vendor}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
              Training Tracks
            </h4>
            <ul className="space-y-2.5 text-sm">
              {COURSE_CATEGORIES.filter((c) => c !== 'All Programs').map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat);
                      scrollToPrograms();
                    }}
                    className="hover:text-surkio-sky transition text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Global & Support */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Global Admissions
            </h4>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-surkio-lime">
                <Globe2 className="w-4 h-4" />
                US • UK • Canada • UAE • Global
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Need help picking between 1-on-1 coaching and an upcoming batch, or require
                certification exam assistance?
              </p>
              <button
                type="button"
                onClick={() => onOpenConsult()}
                className="w-full surkio-gradient-btn text-white text-xs font-bold py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-1.5 transition"
              >
                Book Free Consultation
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Surkio Worldwide. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            CompTIA, Cisco, ISACA, Microsoft, AWS, Google Cloud, PMP® &amp; ITIL® are
            registered trademarks of their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
