import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';
import { whyData } from '../../data/content';

export default function WhyImportant() {
  return (
    <section id="why" className="py-24 bg-slate-50">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            tag="Актуальность"
            title={whyData.title}
            subtitle={whyData.intro}
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-5">
          {whyData.reasons.map((reason, i) => (
            <AnimatedSection key={reason.title} delay={i * 0.08}>
              <div className="card h-full hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
                <div className="text-3xl mb-4">{reason.icon}</div>
                <h3 className="font-semibold text-slate-900 text-lg mb-2 group-hover:text-indigo-600 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{reason.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
