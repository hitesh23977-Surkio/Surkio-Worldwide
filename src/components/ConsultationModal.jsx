import { X, Award } from 'lucide-react';
import ConsultationForm from './ConsultationForm';

export default function ConsultationModal({ isOpen, initialData, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-surkio-obsidian/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="surkio-mesh-bg text-white p-6 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-surkio-obsidian bg-surkio-lime px-3 py-1 rounded-full mb-2">
            <Award className="w-3.5 h-3.5" />
            Free Career &amp; Certification Counseling
          </div>
          <h3 className="text-2xl font-extrabold">
            Book Your 1-on-1 Demo or Live Batch Seat
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Surkio Worldwide • Delhi, India • Serving US, UK, Canada, UAE &amp; Global Timezones
          </p>
        </div>

        <div className="p-6 sm:p-7">
          <ConsultationForm
            initialData={initialData}
            compact
            source="consultation_modal"
          />
        </div>
      </div>
    </div>
  );
}
