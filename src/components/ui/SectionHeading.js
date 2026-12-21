export default function SectionHeading({ eyebrow, title, subtitle, className = "" }) {
  return (
    <div className={`mb-12 max-w-2xl md:mb-14 ${className}`}>
      {eyebrow ? (
        <p className="credit text-brand-700 dark:text-brand-400">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="section-title mt-4 text-ink-950 dark:text-zinc-50">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-lg leading-relaxed text-ink-600 dark:text-zinc-400">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
