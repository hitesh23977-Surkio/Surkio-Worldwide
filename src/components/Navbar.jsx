import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Search,
  Phone,
  MessageCircle,
  Menu,
  X,
  ArrowRight,
  Globe2,
  Sparkles,
  Award,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  COURSE_CATEGORIES,
  COURSES,
} from '../data/surkioData';

export default function Navbar({
  onSelectCourse,
  onSelectCategory,
  onOpenConsult,
}) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMegaCat, setActiveMegaCat] = useState('All Programs');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const megaRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const megaCourses =
    activeMegaCat === 'All Programs'
      ? COURSES.slice(0, 6)
      : COURSES.filter((c) => c.category === activeMegaCat).slice(0, 6);

  const searchResults =
    searchTerm.trim().length > 0
      ? COURSES.filter(
          (c) =>
            c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.shortCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.category.toLowerCase().includes(searchTerm.toLowerCase())
        ).slice(0, 6)
      : [];

  const scrollToSection = (id) => {
    setMobileOpen(false);
    setMegaOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Announcement Bar (Simplilearn style) */}
      <div className="bg-gradient-to-r from-surkio-royal via-surkio-blue to-surkio-emerald text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-surkio-lime shrink-0" />
            <span>
              Live 1-on-1 &amp; Global Batches Open —{' '}
              <strong className="font-semibold">
                CompTIA, Cisco, ISACA, AWS, Microsoft &amp; Google
              </strong>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-white/95">
              <Globe2 className="w-3.5 h-3.5 text-surkio-lime" />
              US • UK • Canada • UAE • Worldwide
            </span>
            <a
              href={BUSINESS_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 bg-black/25 hover:bg-black/40 px-2.5 py-0.5 rounded-full transition"
            >
              <MessageCircle className="w-3.5 h-3.5 text-surkio-lime" />
              WhatsApp: {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-surkio-obsidian/95 backdrop-blur-md border-b border-white/10 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] py-2.5 flex items-center justify-between gap-3">
          {/* Logo + All Courses Mega Menu Trigger */}
          <div className="flex items-center gap-4 lg:gap-5">
            <a
              href="#top"
              className="flex items-center gap-2.5 shrink-0 group"
              aria-label="Surkio Worldwide Home"
            >
              <div className="h-11 w-11 rounded-xl overflow-hidden bg-black border border-white/15 p-0.5 flex items-center justify-center shadow-glowBlue">
                <img
                  src="/logo.jpg"
                  alt="Surkio Worldwide Logo"
                  className="h-full w-full object-contain rounded-lg"
                />
              </div>
              <div className="leading-tight">
                <span className="block text-lg font-extrabold tracking-tight text-white">
                  Surk<span className="text-surkio-lime">i</span>o
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.26em] text-surkio-sky uppercase">
                  Worldwide
                </span>
              </div>
            </a>

            {/* All Courses Mega Dropdown */}
            <div className="relative hidden lg:block" ref={megaRef}>
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 bg-surkio-blue hover:bg-surkio-royal text-white font-semibold text-sm px-4 py-2.5 rounded-xl transition shadow-glowBlue"
              >
                <span>All Courses</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    megaOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {megaOpen && (
                <div className="absolute left-0 mt-3 w-[720px] bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden grid grid-cols-12 z-50">
                  <div className="col-span-5 bg-slate-50 border-r border-slate-200 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
                      Certification Tracks
                    </p>
                    <div className="space-y-1">
                      {COURSE_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onMouseEnter={() => setActiveMegaCat(cat)}
                          onClick={() => {
                            onSelectCategory(cat);
                            setMegaOpen(false);
                            scrollToSection('programs');
                          }}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition ${
                            activeMegaCat === cat
                              ? 'bg-surkio-blue text-white shadow-sm'
                              : 'text-slate-700 hover:bg-slate-200/60'
                          }`}
                        >
                          <span className="truncate">{cat}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-7 p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-surkio-blue">
                          {activeMegaCat}
                        </p>
                        <span className="text-xs text-slate-500">
                          1-on-1 &amp; Live Batches
                        </span>
                      </div>
                      <div className="space-y-2">
                        {megaCourses.map((course) => (
                          <button
                            key={course.id}
                            type="button"
                            onClick={() => {
                              setMegaOpen(false);
                              onSelectCourse(course);
                            }}
                            className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50/70 border border-transparent hover:border-blue-100 transition group"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-slate-800 group-hover:text-surkio-blue line-clamp-1">
                                {course.title}
                              </span>
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0">
                                {course.vendor}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {course.duration1on1} • Pass Rate {course.passRate}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500 flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-surkio-emerald" />
                        Certification Assistance Included
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCategory(activeMegaCat);
                          setMegaOpen(false);
                          scrollToSection('programs');
                        }}
                        className="text-xs font-bold text-surkio-blue hover:underline inline-flex items-center gap-1"
                      >
                        Explore All Programs <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Search Input (Desktop) */}
          <div className="relative flex-1 max-w-xs hidden xl:block" ref={searchRef}>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Search Security+, CCNA, AWS, PMP..."
                className="w-full bg-white/10 hover:bg-white/15 focus:bg-white focus:text-slate-900 placeholder:text-slate-400 text-sm pl-10 pr-4 py-2 rounded-xl border border-white/15 focus:border-surkio-sky outline-none transition"
              />
            </div>

            {searchFocused && searchTerm.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  searchResults.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        setSearchTerm('');
                        onSelectCourse(c);
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50 border-b border-slate-100 last:border-none flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-800 line-clamp-1">
                          {c.title}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {c.vendor} • {c.category}
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-surkio-blue shrink-0" />
                    </button>
                  ))
                ) : (
                  <div className="p-3 text-xs text-slate-500">
                    No matching course found. Ask our advisors for custom 1-on-1 prep!
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-200">
            <button
              type="button"
              onClick={() => scrollToSection('programs')}
              className="hover:text-surkio-lime transition"
            >
              Programs
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('formats')}
              className="hover:text-surkio-lime transition"
            >
              1-on-1 vs Batch
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('assistance')}
              className="hover:text-surkio-lime transition"
            >
              Cert Assistance
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('reviews')}
              className="hover:text-surkio-lime transition"
            >
              Reviews
            </button>
          </div>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-white border border-white/15 hover:border-white/30 px-3 py-2 rounded-xl transition"
            >
              <Phone className="w-3.5 h-3.5 text-surkio-lime" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenConsult()}
              className="surkio-gradient-btn text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-glowBlue transition whitespace-nowrap"
            >
              Free Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/15 text-white"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-surkio-navy border-t border-white/10 px-4 py-5 space-y-4">
            <div className="flex flex-col space-y-2 text-sm font-medium">
              <button
                type="button"
                onClick={() => scrollToSection('programs')}
                className="text-left px-3 py-2.5 rounded-xl hover:bg-white/10"
              >
                Certification Programs
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('formats')}
                className="text-left px-3 py-2.5 rounded-xl hover:bg-white/10"
              >
                One-on-One vs Live Batch
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('assistance')}
                className="text-left px-3 py-2.5 rounded-xl hover:bg-white/10"
              >
                Certification Assistance
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('reviews')}
                className="text-left px-3 py-2.5 rounded-xl hover:bg-white/10"
              >
                Learner Reviews &amp; FAQs
              </button>
            </div>

            <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-surkio-emerald text-white font-semibold text-sm py-3 rounded-xl"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsult();
                }}
                className="surkio-gradient-btn text-white font-bold text-sm py-3 rounded-xl"
              >
                Book Free Consultation
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
