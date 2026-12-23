import { useState } from 'react';
import {
  Star,
  Clock,
  ShieldCheck,
  ArrowRight,
  Search,
  SlidersHorizontal,
  UserCheck,
  Users,
  Sparkles,
} from 'lucide-react';
import {
  COURSES,
  COURSE_CATEGORIES,
  VENDOR_FILTERS,
} from '../data/surkioData';

export default function CourseCatalog({
  selectedCategory,
  onSelectCategory,
  selectedVendor,
  onSelectVendor,
  onSelectCourse,
  onOpenConsult,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [modeFilter, setModeFilter] = useState('All Modes');
  const [showAll, setShowAll] = useState(false);

  const filteredCourses = COURSES.filter((course) => {
    const matchesCat =
      selectedCategory === 'All Programs' || course.category === selectedCategory;
    const matchesVendor =
      selectedVendor === 'All Vendors' || course.vendor === selectedVendor;
    const matchesMode =
      modeFilter === 'All Modes' || course.formats.includes(modeFilter);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      course.title.toLowerCase().includes(q) ||
      course.vendor.toLowerCase().includes(q) ||
      course.shortCode.toLowerCase().includes(q) ||
      course.summary.toLowerCase().includes(q);
    return matchesCat && matchesVendor && matchesMode && matchesQuery;
  });

  const visibleCourses = showAll ? filteredCourses : filteredCourses.slice(0, 6);

  const resetFilters = () => {
    onSelectCategory('All Programs');
    onSelectVendor('All Vendors');
    setModeFilter('All Modes');
    setSearchQuery('');
  };

  return (
    <section id="programs" className="py-16 lg:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-surkio-blue bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5 text-surkio-emerald" />
              Industry-Recognized Certification Bootcamps
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Explore Our Global Certification Programs
            </h2>
            <p className="text-slate-600 mt-2.5 text-base font-body">
              Choose between personalized <strong className="text-slate-800">1-on-1 Live Coaching</strong>{' '}
              or <strong className="text-slate-800">Interactive Small-Group Batches</strong> —
              every track includes labs, exam mocks &amp; certification assistance.
            </p>
          </div>

          {/* Search + Mode Filter */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by exam code or skill..."
                className="w-full bg-white border border-slate-200 focus:border-surkio-blue rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none shadow-sm"
              />
            </div>

            <div className="inline-flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
              {['All Modes', '1-on-1 Live', 'Interactive Batch'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModeFilter(m)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                    modeFilter === m
                      ? 'bg-surkio-navy text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-4">
          {COURSE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                onSelectCategory(category);
                setShowAll(false);
              }}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition border ${
                selectedCategory === category
                  ? 'bg-surkio-blue text-white border-surkio-blue shadow-glowBlue'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-surkio-blue/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Vendor Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Vendor:
            </span>
            {VENDOR_FILTERS.filter((vendor) => vendor !== 'All Vendors').map((vendor) => (
              <button
                key={vendor}
                type="button"
                onClick={() => {
                  onSelectVendor(selectedVendor === vendor ? 'All Vendors' : vendor);
                  setShowAll(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition border ${
                  selectedVendor === vendor
                    ? 'bg-surkio-obsidian text-surkio-lime border-surkio-obsidian'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {vendor}
              </button>
            ))}
            {selectedVendor !== 'All Vendors' && (
              <button
                type="button"
                onClick={() => {
                  onSelectVendor('All Vendors');
                  setShowAll(false);
                }}
                className="text-xs font-semibold text-surkio-blue hover:underline ml-1"
              >
                Clear
              </button>
            )}
          </div>

          <span className="text-xs font-medium text-slate-500">
            Showing {visibleCourses.length} of {filteredCourses.length} programs
          </span>
        </div>

        {/* Course Cards Grid */}
        {visibleCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCourses.map((course, idx) => (
              <article
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-cardHover hover:-translate-y-1 transition-all duration-200 flex flex-col overflow-hidden"
              >
                {/* Brand Gradient Top Accent */}
                <div
                  className={`h-1.5 w-full ${
                    idx % 2 === 0
                      ? 'bg-gradient-to-r from-surkio-royal via-surkio-blue to-surkio-sky'
                      : 'bg-gradient-to-r from-surkio-blue via-surkio-emerald to-surkio-lime'
                  }`}
                />

                <div className="p-6 flex-1 flex flex-col">
                  {/* Top Vendor & Badge Row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">
                      {course.vendor} • {course.shortCode}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-surkio-emerald border border-emerald-200">
                      {course.badge}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="text-lg font-extrabold text-slate-900 leading-snug mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-2 font-body mb-4">
                    {course.summary}
                  </p>

                  {/* Delivery Details Box */}
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2 mb-4 text-xs">
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <UserCheck className="w-3.5 h-3.5 text-surkio-blue" />
                        1-on-1 Track:
                      </span>
                      <span className="font-bold text-slate-900">
                        {course.duration1on1}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Users className="w-3.5 h-3.5 text-surkio-emerald" />
                        Live Batch:
                      </span>
                      <span className="font-bold text-slate-900">
                        {course.durationBatch}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700 pt-1 border-t border-slate-200/70">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        {course.nextBatch}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-surkio-emerald">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {course.passRate} Pass Rate
                      </span>
                    </div>
                  </div>

                  {/* Rating & Level */}
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-5 mt-auto">
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {course.rating} ({course.reviews} reviews)
                    </span>
                    <span className="font-medium text-slate-600">{course.level}</span>
                  </div>

                  {/* Card Actions */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="py-2.5 px-3 rounded-xl border border-surkio-blue text-surkio-blue hover:bg-blue-50 font-bold text-xs sm:text-sm transition"
                    >
                      View Syllabus
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenConsult({
                          courseTitle: course.title,
                        })
                      }
                      className="py-2.5 px-3 rounded-xl surkio-gradient-btn text-white font-bold text-xs sm:text-sm transition inline-flex items-center justify-center gap-1.5"
                    >
                      Enroll / Demo
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-lg font-bold text-slate-900">
              No exact program matched your filter
            </p>
            <p className="text-sm text-slate-600 mt-1 mb-5">
              We deliver custom 1-on-1 training across 50+ CompTIA, Cisco, ISACA, Microsoft, AWS, and Google certifications.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => onOpenConsult()}
                className="px-5 py-2.5 rounded-xl surkio-gradient-btn text-white text-sm font-bold"
              >
                Request Custom Course
              </button>
            </div>
          </div>
        )}

        {/* Show More / Less Button */}
        {filteredCourses.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition"
            >
              {showAll
                ? 'Show Fewer Programs'
                : `View All ${filteredCourses.length} Certification Programs`}
              <ArrowRight
                className={`w-4 h-4 transition-transform ${
                  showAll ? '-rotate-90' : 'rotate-90'
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
