import { useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';
import { checklistData } from '../../data/content';

export default function Checklist() {
  const allItems = checklistData.flatMap((s, si) =>
    s.items.map((_, ii) => `${si}-${ii}`)
  );
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggle = (key: string) => {
    setChecked(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const total = allItems.length;
  const done = checked.size;
  const pct = Math.round((done / total) * 100);

  return (
    <section id="checklist" className="py-24 bg-slate-50">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            tag="Чек-лист"
            title="Чек-лист организатора"
            subtitle="Отмечай выполненные пункты. Всего 25 задач — от первой идеи до финального отчёта."
          />
        </AnimatedSection>

        {/* Progress */}
        <AnimatedSection delay={0.1}>
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-slate-800">Прогресс</span>
              <span className="text-indigo-600 font-bold">{done}/{total}</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-sm text-slate-400 mt-2">{pct}% выполнено</p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {checklistData.map((section, si) => (
            <AnimatedSection key={section.title} delay={si * 0.07}>
              <div className="card h-full">
                <h3 className="font-semibold text-slate-800 mb-4 pb-3 border-b border-slate-100">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, ii) => {
                    const key = `${si}-${ii}`;
                    const isChecked = checked.has(key);
                    return (
                      <li key={ii}>
                        <button
                          onClick={() => toggle(key)}
                          className="flex items-start gap-3 text-left w-full group"
                        >
                          {isChecked
                            ? <CheckCircle2 size={18} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                            : <Circle size={18} className="text-slate-300 flex-shrink-0 mt-0.5 group-hover:text-indigo-300 transition-colors" />
                          }
                          <span className={`text-sm leading-snug transition-colors ${
                            isChecked ? 'text-slate-400 line-through' : 'text-slate-600 group-hover:text-slate-900'
                          }`}>
                            {item}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
