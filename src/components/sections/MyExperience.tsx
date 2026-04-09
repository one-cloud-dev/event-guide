import { Users, Calendar, Award } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';
import { experienceData } from '../../data/content';

export default function MyExperience() {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader tag="Личный опыт" title={experienceData.title} />
        </AnimatedSection>

        <div className="grid sm:grid-cols-3 gap-5">
          {experienceData.events.map((event, i) => (
            <AnimatedSection key={event.name} delay={i * 0.1}>
              <div className={`card border-2 ${event.color} hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 h-full flex flex-col`}>
                <span className={`badge ${event.tag} self-start mb-4`}>{event.role}</span>
                <h3 className="font-semibold text-slate-900 text-base mb-4 leading-tight">
                  {event.name}
                </h3>
                <div className="mt-auto space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Calendar size={14} className="text-slate-400" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Users size={14} className="text-slate-400" />
                    {event.participants} участников
                  </div>
                  <div className="flex items-center gap-2 text-sm text-indigo-600 font-medium">
                    <Award size={14} />
                    {event.result}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
