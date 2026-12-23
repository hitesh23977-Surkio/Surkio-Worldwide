import { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Award,
  FileCheck2,
  Laptop,
  Target,
} from 'lucide-react';
import { CERTIFICATION_ASSISTANCE_STEPS } from '../data/surkioData';

const STEP_ICONS = [FileCheck2, Laptop, Target, Award];

export default function CertificationAssistance({ onOpenConsult }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="assistance"
      className="py-16 lg:py-20 surkio-mesh-bg text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 surkio-grid-pattern pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-surkio-obsidian bg-surkio-lime px-3.5 py-1.5 rounded-full shadow-glowLime">
              <ShieldCheck className="w-4 h-4" />
              End-to-End Certification Assistance
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              From First Class to Certified Credential —{' '}
              <span className="surkio-gradient-text">We Guide Every Step</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed font-body">
              Most training institutes stop when the last slide ends. Surkio Worldwide pairs your
              live instruction with dedicated certification assistance—covering eligibility audits,
              exam simulations, voucher guidance, and test-center scheduling.
            </p>

            <div className="space-y-3 pt-2">
              {[
                'PMI 35-hour certificates & ISACA CISA/CISM application checks',
                'Performance-based lab drills & 85%+ readiness benchmarking',
                'Pearson VUE / PSI / PeopleCert scheduling & voucher support',
                '1-on-1 post-course doubt clearing until you pass',
              ].map((bullet) => (
                <div key={bullet} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-surkio-lime shrink-0" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={() => onOpenConsult({ courseTitle: 'Certification Assistance & Exam Roadmap' })}
                className="surkio-gradient-btn text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-glowBlue inline-flex items-center gap-2 transition"
              >
                Speak with a Certification Specialist
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive 4-Step Pipeline Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CERTIFICATION_ASSISTANCE_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || ShieldCheck;
              const isActive = activeStep === idx;

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-6 rounded-2xl border transition-all ${
                    isActive
                      ? 'bg-surkio-slate border-surkio-sky shadow-glowBlue scale-[1.01]'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`h-11 w-11 rounded-xl flex items-center justify-center ${
                        isActive
                          ? 'bg-surkio-blue text-white'
                          : 'bg-white/10 text-surkio-lime'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-black text-white/25">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-body">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
