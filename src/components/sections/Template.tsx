import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeader from '../ui/SectionHeader';

const fields = [
  { id: 'name', label: 'Название мероприятия', placeholder: 'Например: Школьный квест «Детективы»' },
  { id: 'goal', label: 'Цель', placeholder: 'Что хочешь достичь?' },
  { id: 'audience', label: 'Целевая аудитория', placeholder: 'Возраст, количество человек' },
  { id: 'date', label: 'Дата и время', placeholder: 'ДД.ММ.ГГГГ, начало в __:__' },
  { id: 'location', label: 'Место проведения', placeholder: 'Адрес / зал / онлайн-ссылка' },
  { id: 'budget', label: 'Бюджет', placeholder: 'Общая сумма в рублях' },
  { id: 'team', label: 'Команда организаторов', placeholder: 'Имена и роли' },
  { id: 'program', label: 'Краткая программа', placeholder: '10:00 — Регистрация\n10:30 — Открытие\n...' },
  { id: 'risks', label: 'Ключевые риски', placeholder: 'Что может пойти не так?' },
  { id: 'metrics', label: 'Критерии успеха', placeholder: 'Как поймёшь, что всё прошло хорошо?' },
];

export default function Template() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const update = (id: string, val: string) =>
    setValues(prev => ({ ...prev, [id]: val }));

  const buildText = () =>
    fields
      .map(f => `${f.label}:\n${values[f.id] || '—'}\n`)
      .join('\n');

  const copy = async () => {
    await navigator.clipboard.writeText(buildText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="template" className="py-24 bg-white">
      <div className="section-container">
        <AnimatedSection>
          <SectionHeader
            tag="Шаблон"
            title="Шаблон мероприятия"
            subtitle="Заполни поля прямо здесь — и скопируй готовый план одной кнопкой."
          />
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="card max-w-3xl">
            <div className="grid sm:grid-cols-2 gap-5 mb-6">
              {fields.map(f => (
                <div
                  key={f.id}
                  className={f.id === 'program' || f.id === 'risks' || f.id === 'metrics' ? 'sm:col-span-2' : ''}
                >
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                    {f.label}
                  </label>
                  {f.id === 'program' ? (
                    <textarea
                      rows={4}
                      placeholder={f.placeholder}
                      value={values[f.id] || ''}
                      onChange={e => update(f.id, e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none transition"
                    />
                  ) : (
                    <input
                      type="text"
                      placeholder={f.placeholder}
                      value={values[f.id] || ''}
                      onChange={e => update(f.id, e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
                    />
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={copy}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 text-sm"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Скопировано!' : 'Скопировать план'}
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
