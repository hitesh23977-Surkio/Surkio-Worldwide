import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/surkioData';
import ConsultationForm from './ConsultationForm';

export default function ConsultationSection() {
  return (
    <section id="contact" className="py-16 lg:py-20 bg-slate-100 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Dark Info Column */}
          <div className="lg:col-span-5 surkio-mesh-bg text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-surkio-obsidian bg-surkio-lime px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                Talk to Surkio Worldwide
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Ready to Start Your Next Certification Journey?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-body">
                Get a customized One-on-One schedule or upcoming Live Batch calendar for
                CompTIA, Cisco, ISACA, Microsoft, AWS, Google, or PMP® certifications.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-surkio-lime" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                    Headquarters
                  </p>
                  <p className="font-semibold text-white">Delhi, India</p>
                  <p className="text-xs text-slate-400">
                    Serving US, UK, Canada, UAE &amp; Global Clients Online
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-surkio-sky" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                    Phone &amp; Admissions Desk
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-bold text-white hover:text-surkio-lime transition"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-surkio-lime" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                    Instant WhatsApp Support
                  </p>
                  <a
                    href={BUSINESS_INFO.whatsappBaseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-white hover:text-surkio-lime transition"
                  >
                    {BUSINESS_INFO.whatsappDisplay} (Click to Chat)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-white/10">
                <Clock className="w-4 h-4 text-surkio-lime shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300">{BUSINESS_INFO.hours}</p>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-8 sm:p-10">
            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Request Your Free Demo Class &amp; Fee Quote
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Tell us your target certification and timezone—we will reply within 2 hours.
              </p>
            </div>
            <ConsultationForm source="website_section" />
          </div>
        </div>
      </div>
    </section>
  );
}
