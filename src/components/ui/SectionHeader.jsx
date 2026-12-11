export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#12151b] px-3 py-1 font-mono text-[11px] tracking-wider text-[#4db6ac] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#4db6ac]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#f3f2ee] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[#98a0ac]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
