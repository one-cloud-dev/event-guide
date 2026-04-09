import { motion } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import { conclusionData } from '../../data/content';

export default function Conclusion() {
  return (
    <section id="conclusion" className="py-24 bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
      <div className="section-container">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-indigo-200 mb-4">
              Вывод
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              {conclusionData.title}
            </h2>

            <motion.blockquote
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl sm:text-2xl font-light text-indigo-100 italic mb-8 leading-relaxed"
            >
              «{conclusionData.quote}»
            </motion.blockquote>

            <p className="text-indigo-100 text-base leading-relaxed mb-10">
              {conclusionData.text}
            </p>

            <div className="flex flex-wrap gap-2 justify-center">
              {conclusionData.tags.map(tag => (
                <span
                  key={tag}
                  className="badge bg-white/15 text-white border border-white/20 hover:bg-white/25 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
