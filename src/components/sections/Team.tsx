import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';
import { teamData } from '../../data/content';

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            tag="Команда"
            title="Роли в команде"
            subtitle="Успешное мероприятие — это командная работа. Каждая роль важна."
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {teamData.map((member, i) => (
            <AnimatedSection key={member.role} delay={i * 0.07}>
              <div className="card h-full hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
                <div className="text-3xl mb-3">{member.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
                  {member.role}
                </h3>
                <ul className="space-y-2">
                  {member.responsibilities.map((r, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-300 mt-1.5 flex-shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
