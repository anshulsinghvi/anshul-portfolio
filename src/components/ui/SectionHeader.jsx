import Reveal from './Reveal';

export default function SectionHeader({ eyebrow, title, copy, align = 'center' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <Reveal className={`mb-12 flex flex-col ${alignment}`}>
      {eyebrow && (
        <span className="mb-4 rounded-full border border-cyan-300/20 bg-cyan-300/[0.08] px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-cyan-100">
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl font-black text-white sm:text-5xl">
        <span className="text-gradient-primary">{title}</span>
      </h2>
      {copy && <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">{copy}</p>}
    </Reveal>
  );
}
