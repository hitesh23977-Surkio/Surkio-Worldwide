import { useState } from 'react';
import {
  Search,
  ArrowRight,
  CheckCircle2,
  Globe2,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Users,
  UserCheck,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  COURSES,
  HERO_STATS,
} from '../data/surkioData';

const QUICK_VENDORS = ['CompTIA', 'Cisco', 'ISACA', 'Microsoft', 'AWS', 'Google', 'PMI & Axelos'];

export default function Hero({
  onSelectCourse,
  onSelectVendor,
  onOpenConsult,
}) {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('One-on-One');
  const [domain, setDomain] = useState('Cybersecurity & Governance');
  const [region, setRegion] = useState('United States (EST / PST)');

  const filteredMatches =
    query.trim().length > 0
      ? COURSES.filter(
          (c) =>
            c.title.toLowerCase().includes(query.toLowerCase()) ||
            c.vendor.toLowerCase().includes(query.toLowerCase()) ||
            c.shortCode.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 5)
      : [];

  const recommendedCourse =
    COURSES.find((c) => c.category === domain) || COURSES[0];

  const handleMatcherConsult = () => {
    onOpenConsult({
      mode,
      domain,
      region,
      courseTitle: recommendedCourse.title,
    });
  };

  return (
    <section
      id="top"
      className="relative surkio-mesh-bg text-white overflow-hidden border-b border-white/10"
    >
      <div className="absolute inset-0 surkio-grid-pattern pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-slate-200">
              <span className="inline-flex h-2 w-2 rounded-full bg-surkio-lime animate-pulse" />
              <span>Headquartered in Delhi, India</span>
              <span className="text-slate-400">•</span>
              <span className="text-surkio-sky font-semibold">
                Serving US, UK, Canada, UAE &amp; Global Learners
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12]">
              Master Global IT &amp; Management Certifications with{' '}
              <span className="surkio-gradient-text">
                1-on-1 &amp; Live Batch Training
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-body">
              Surkio Worldwide empowers IT professionals and enterprise teams across the
              <strong className="text-white font-semibold"> US, UK, Canada, and UAE</strong>{' '}
              to clear CompTIA, Cisco, ISACA, Microsoft, AWS, Google &amp; PMP certifications
              with live hands-on labs and end-to-end certification assistance.
            </p>

            {/* Simplilearn-style Search Bar */}
            <div className="relative max-w-xl">
              <div className="flex items-center bg-white rounded-2xl p-1.5 shadow-2xl border border-white/20">
                <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What do you want to certify in? (e.g. Security+, CISM, AWS, CCNA)"
                  className="w-full px-3 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 outline-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => {
                    const target = document.getElementById('programs');
                    if (target) target.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="surkio-gradient-btn text-white text-xs sm:text-sm font-bold px-4 sm:px-5 py-3 rounded-xl shrink-0 transition"
                >
                  Find Course
                </button>
              </div>

              {filteredMatches.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-30">
                  {filteredMatches.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => {
                        setQuery('');
                        onSelectCourse(course);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b border-slate-100 last:border-none flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-800">{course.title}</p>
                        <p className="text-xs text-slate-500">
                          {course.vendor} • {course.duration1on1} • Pass Rate {course.passRate}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-surkio-blue inline-flex items-center gap-1 shrink-0">
                        Syllabus <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Vendor Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
                Top Tracks:
              </span>
              {QUICK_VENDORS.map((vendor) => (
                <button
                  key={vendor}
                  type="button"
                  onClick={() => {
                    onSelectVendor(vendor);
                    const el = document.getElementById('programs');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-surkio-blue border border-white/10 hover:border-surkio-sky text-slate-100 transition"
                >
                  {vendor}
                </button>
              ))}
            </div>

            {/* Value Badges */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-surkio-lime" />
                Live 1-on-1 Custom Timings
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-surkio-lime" />
                Small Interactive Batches
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-surkio-sky" />
                Full Exam &amp; Voucher Assistance
              </span>
            </div>
          </div>

          {/* Right Interactive Program Advisor Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-surkio-slate/90 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-7 shadow-2xl">
              <div className="absolute -top-3.5 right-6 inline-flex items-center gap-1.5 bg-surkio-lime text-surkio-obsidian text-xs font-extrabold px-3 py-1 rounded-full shadow-glowLime">
                <Sparkles className="w-3.5 h-3.5" />
                Interactive Track Matcher
              </div>

              <div className="mb-5">
                <h2 className="text-xl font-bold text-white">
                  Build Your Certification Plan
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Pick your format, domain, and timezone to preview your ideal training path.
                </p>
              </div>

              {/* Format Toggle */}
              <div className="mb-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  1. Training Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMode('One-on-One')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                      mode === 'One-on-One'
                        ? 'bg-surkio-blue border-surkio-sky text-white shadow-glowBlue'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    1-on-1 Live
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('Live Batch')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                      mode === 'Live Batch'
                        ? 'bg-surkio-blue border-surkio-sky text-white shadow-glowBlue'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <Users className="w-4 h-4" />
                    Live Batch
                  </button>
                </div>
              </div>

              {/* Target Domain */}
              <div className="mb-4">
                <label
                  htmlFor="hero-domain"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
                >
                  2. Certification Domain
                </label>
                <select
                  id="hero-domain"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="w-full bg-surkio-navy border border-white/15 text-white text-sm rounded-xl px-3.5 py-2.5 outline-none focus:border-surkio-sky"
                >
                  <option value="Cybersecurity & Governance">
                    Cybersecurity &amp; Governance (CompTIA, ISACA, SC-100)
                  </option>
                  <option value="Cloud & DevOps">
                    Cloud Architecture (AWS, Azure, Google Cloud)
                  </option>
                  <option value="Networking & Infrastructure">
                    Networking &amp; Infrastructure (Cisco CCNA / CCNP)
                  </option>
                  <option value="IT & Project Management">
                    IT &amp; Project Management (PMP®, ITIL® 4)
                  </option>
                  <option value="Data & AI">
                    Data Engineering &amp; Enterprise GenAI (Google Cloud)
                  </option>
                </select>
              </div>

              {/* Region / Timezone */}
              <div className="mb-5">
                <label
                  htmlFor="hero-region"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
                >
                  3. Preferred Region / Timezone
                </label>
                <div className="relative">
                  <Globe2 className="w-4 h-4 text-surkio-lime absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    id="hero-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full bg-surkio-navy border border-white/15 text-white text-sm rounded-xl pl-10 pr-3.5 py-2.5 outline-none focus:border-surkio-sky"
                  >
                    <option>United States (EST / PST)</option>
                    <option>United Kingdom (GMT / BST)</option>
                    <option>Canada (EST / MST / PST)</option>
                    <option>United Arab Emirates (GST)</option>
                    <option>India &amp; APAC (IST / SGT)</option>
                  </select>
                </div>
              </div>

              {/* Live Recommendation Preview */}
              <div className="bg-surkio-obsidian/80 border border-white/10 rounded-2xl p-4 mb-5">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-surkio-lime mb-1">
                  <span>Recommended Flagship</span>
                  <span>{recommendedCourse.passRate} Pass Rate</span>
                </div>
                <p className="text-sm font-bold text-white leading-snug">
                  {recommendedCourse.title}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Format:{' '}
                  <span className="text-slate-200 font-medium">{mode}</span> •{' '}
                  {mode === 'One-on-One'
                    ? recommendedCourse.duration1on1
                    : recommendedCourse.durationBatch}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleMatcherConsult}
                  className="surkio-gradient-btn text-white font-bold text-sm py-3 px-4 rounded-xl shadow-glowBlue transition flex items-center justify-center gap-2"
                >
                  Get Custom Plan
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
                    `Hi Surkio Worldwide, I am interested in ${mode} training for ${recommendedCourse.title} from ${region}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 hover:bg-surkio-emerald border border-white/15 hover:border-surkio-emerald text-white font-semibold text-sm py-3 px-4 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-surkio-lime" />
                  WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
