import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';
import { aboutData } from '../../data/content';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader tag="О проекте" title={aboutData.title} />
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <AnimatedSection className="lg:col-span-3" delay={0.1}>
            <p className="text-lg text-slate-600 leading-relaxed">
              {aboutData.text}
            </p>
          </AnimatedSection>

          <AnimatedSection className="lg:col-span-2" delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {aboutData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="card hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="text-3xl font-bold text-indigo-600 mb-1">{item.value}</div>
                  <div className="text-sm text-slate-500 leading-tight">{item.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
