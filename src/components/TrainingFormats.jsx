import {
  Check,
  UserCheck,
  Users,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { TRAINING_MODES } from '../data/surkioData';

const MODE_ICONS = {
  'one-on-one': UserCheck,
  batch: Users,
  'certification-assistance': ShieldCheck,
};

export default function TrainingFormats({ onOpenConsult }) {
  return (
    <section id="formats" className="py-16 lg:py-20 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-surkio-blue bg-blue-50 border border-blue-200 px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 text-surkio-emerald" />
            Flexible Global Delivery Models
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Learn Your Way: One-on-One, Live Batches &amp; Certification Assistance
          </h2>
          <p className="text-slate-600 mt-3 text-base font-body">
            Whether you need private mentoring around a busy US/UK/CA/UAE workweek, a structured
            peer cohort, or dedicated exam &amp; certification assistance, Surkio Worldwide has you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {TRAINING_MODES.map((item, idx) => {
            const Icon = MODE_ICONS[item.id] || UserCheck;
            const isFeatured = idx === 0;

            return (
              <div
                key={item.id}
                className={`rounded-3xl p-7 flex flex-col justify-between transition ${
                  isFeatured
                    ? 'bg-surkio-obsidian text-white shadow-2xl border-2 border-surkio-blue relative'
                    : 'bg-slate-50 text-slate-900 border border-slate-200 hover:border-surkio-blue/50 hover:shadow-cardHover'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div
                      className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                        isFeatured
                          ? 'bg-surkio-blue text-white shadow-glowBlue'
                          : 'bg-white border border-slate-200 text-surkio-blue shadow-sm'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                        isFeatured
                          ? 'bg-surkio-lime text-surkio-obsidian'
                          : 'bg-blue-100 text-surkio-royal'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold">{item.title}</h3>
                  <p
                    className={`text-xs font-semibold mt-1 ${
                      isFeatured ? 'text-surkio-sky' : 'text-surkio-blue'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                  <p
                    className={`text-sm mt-3 leading-relaxed font-body ${
                      isFeatured ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>

                  <ul
                    className={`space-y-3 mt-6 pt-5 border-t ${
                      isFeatured ? 'border-white/10' : 'border-slate-200/80'
                    }`}
                  >
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                            isFeatured
                              ? 'bg-surkio-emerald/20 text-surkio-lime'
                              : 'bg-emerald-100 text-surkio-emerald'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span className={isFeatured ? 'text-slate-200' : 'text-slate-700'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenConsult(
                      item.id === 'certification-assistance'
                        ? {
                            mode: 'Certification Assistance',
                            courseTitle: 'Certification Assistance & Exam Roadmap',
                          }
                        : {
                            mode: item.id === 'one-on-one' ? 'One-on-One' : 'Live Batch',
                          }
                    )
                  }
                  className={`mt-8 w-full py-3.5 px-5 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition ${
                    isFeatured
                      ? 'surkio-gradient-btn text-white shadow-glowBlue'
                      : 'bg-surkio-navy hover:bg-surkio-blue text-white'
                  }`}
                >
                  {item.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
