interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeader({ tag, title, subtitle, centered = false }: SectionHeaderProps) {
  const align = centered ? 'text-center' : '';
  return (
    <div className={`mb-10 ${align}`}>
      {tag && (
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-3">
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-lg text-slate-500 max-w-2xl" style={centered ? { margin: '12px auto 0' } : {}}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
