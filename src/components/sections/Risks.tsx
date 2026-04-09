import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';
import { risksData } from '../../data/content';

const levelConfig = {
  high: { label: 'Высокий', className: 'bg-red-50 text-red-600 border border-red-100' },
  medium: { label: 'Средний', className: 'bg-amber-50 text-amber-600 border border-amber-100' },
  low: { label: 'Низкий', className: 'bg-green-50 text-green-600 border border-green-100' },
};

export default function Risks() {
  return (
    <section id="risks" className="py-24 bg-white">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            tag="Управление рисками"
            title="Риски и решения"
            subtitle="Самые частые проблемы при организации мероприятий — и как с ними справляться."
          />
        </AnimatedSection>

        <div className="space-y-3">
          {risksData.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.06}>
              <div className="card hover:shadow-md transition-all duration-200">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="text-slate-400 font-bold text-lg leading-none mt-0.5">⚠</span>
                      <h3 className="font-semibold text-slate-900">{item.risk}</h3>
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed pl-8">
                      <span className="font-medium text-indigo-600">Решение: </span>
                      {item.solution}
                    </p>
                  </div>
                  <span className={`badge ${levelConfig[item.level].className} self-start flex-shrink-0`}>
                    {levelConfig[item.level].label}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
