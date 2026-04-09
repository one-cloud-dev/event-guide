import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';
import { budgetData } from '../../data/content';

export default function Budget() {
  return (
    <section id="budget" className="py-24 bg-slate-50">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            tag="Финансы"
            title="Ресурсы и бюджет"
            subtitle="Структура типичного бюджета молодёжного мероприятия. Цифры ориентировочные — адаптируй под свой масштаб."
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Bar chart */}
          <AnimatedSection delay={0.1}>
            <div className="card">
              <h3 className="font-semibold text-slate-800 mb-6">Распределение бюджета</h3>
              <div className="space-y-4">
                {budgetData.map((item) => (
                  <div key={item.category}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-700">{item.category}</span>
                      <span className="text-slate-500">{item.percentage}%</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.color} transition-all duration-700`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Category details */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-3">
              {budgetData.map((item) => (
                <div key={item.category} className="card hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-3 h-3 rounded-full ${item.color} flex-shrink-0`} />
                    <h4 className="font-semibold text-slate-800 text-sm">{item.category}</h4>
                    <span className="ml-auto text-sm font-bold text-slate-500">{item.percentage}%</span>
                  </div>
                  <ul className="space-y-1 pl-6">
                    {item.items.map((it, j) => (
                      <li key={j} className="text-xs text-slate-500">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
