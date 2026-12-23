import {
  X,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Star,
  UserCheck,
  Users,
  MessageCircle,
  ArrowRight,
  Briefcase,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/surkioData';

export default function CourseModal({ course, onClose, onOpenConsult }) {
  if (!course) return null;

  const whatsappText = encodeURIComponent(
    `Hello Surkio Worldwide! I would like syllabus, fee & schedule details for ${course.title} (1-on-1 / Batch).`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-surkio-obsidian/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Header */}
        <div className="surkio-mesh-bg text-white p-6 sm:p-8 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="Close course modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider bg-surkio-blue px-2.5 py-1 rounded-lg">
              {course.vendor}
            </span>
            <span className="text-xs font-semibold bg-white/15 px-2.5 py-1 rounded-lg">
              {course.category}
            </span>
            <span className="text-xs font-bold text-surkio-obsidian bg-surkio-lime px-2.5 py-1 rounded-full">
              {course.passRate} Pass Rate
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight pr-8">
            {course.title}
          </h3>
          <p className="text-sm sm:text-base text-slate-300 mt-2.5 font-body">
            {course.summary}
          </p>

          <div className="flex flex-wrap items-center gap-5 mt-5 pt-4 border-t border-white/15 text-xs sm:text-sm text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <strong>{course.rating}</strong> ({course.reviews} verified reviews)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-surkio-lime" />
              1-on-1: {course.duration1on1}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-surkio-sky" />
              Batch: {course.durationBatch}
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Highlights */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 mb-3">
              Program Highlights &amp; Certification Assistance
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {course.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-xs sm:text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-surkio-emerald shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Curriculum Modules */}
          <div>
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 mb-3">
              Core Curriculum Modules
            </h4>
            <div className="space-y-2">
              {course.curriculum.map((mod, idx) => (
                <div
                  key={mod}
                  className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-white text-sm"
                >
                  <span className="h-7 w-7 rounded-lg bg-blue-50 text-surkio-blue font-extrabold text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="font-semibold text-slate-800">{mod}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Career Outcomes & Next Batch */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2">
                <Briefcase className="w-3.5 h-3.5 text-surkio-blue" />
                Target Career Roles
              </p>
              <div className="flex flex-wrap gap-1.5">
                {course.outcomes.map((role) => (
                  <span
                    key={role}
                    className="text-xs font-semibold bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded-lg"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-2">
                <Clock className="w-3.5 h-3.5 text-surkio-emerald" />
                Availability &amp; Global Slots
              </p>
              <p className="text-sm font-bold text-slate-900">{course.nextBatch}</p>
              <p className="text-xs text-slate-600 mt-0.5">
                Custom 1-on-1 schedules open for US, UK, Canada, UAE &amp; IST.
              </p>
            </div>
          </div>

          {/* Sticky Bottom CTA */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-slate-200">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-surkio-emerald shrink-0" />
              <span>Includes 1-on-1 career counseling &amp; exam readiness plan</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={`${BUSINESS_INFO.whatsappBaseUrl}?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surkio-emerald hover:bg-emerald-600 text-white font-bold text-sm transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Advisor
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenConsult({ courseTitle: course.title });
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl surkio-gradient-btn text-white font-bold text-sm shadow-glowBlue transition"
              >
                Book Free Demo
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
