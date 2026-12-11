export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 max-w-2xl sm:mb-10">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#141619]/12 bg-white px-3 py-1 font-mono text-[11px] tracking-wider text-[#17594a] uppercase shadow-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-[#17594a]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-[#141619] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm leading-relaxed text-[#5a6270] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
