import { ChevronRight } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';
import { stepsData } from '../../data/content';

export default function Algorithm() {
  return (
    <section id="algorithm" className="py-24 bg-slate-50">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            tag="Алгоритм"
            title="Пошаговый алгоритм организации"
            subtitle="9 этапов от идеи до финального отчёта. Каждый шаг проверен на практике."
          />
        </AnimatedSection>

        <div className="space-y-4">
          {stepsData.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 0.05}>
              <details className="group card hover:shadow-md transition-all duration-200 cursor-pointer">
                <summary className="flex items-center gap-4 list-none cursor-pointer select-none">
                  <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm">
                    {step.number}
                  </span>
                  <h3 className="font-semibold text-slate-900 flex-1 text-base sm:text-lg">
                    {step.title}
                  </h3>
                  <ChevronRight
                    size={18}
                    className="text-slate-400 transition-transform duration-200 group-open:rotate-90 flex-shrink-0"
                  />
                </summary>

                <div className="mt-4 pl-14 space-y-4">
                  <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                  {step.tips && (
                    <ul className="space-y-2">
                      {step.tips.map((tip, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-slate-500">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </details>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
