import { Reveal } from "./motion";

/** Label kecil + judul + paragraf pembuka sebuah bagian. */
export function SectionHead({ eyebrow, title, intro, className = "" }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; className?: string }) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <p className="font-display text-sm font-extrabold tracking-widest text-red-text uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.01em] sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </Reveal>
  );
}
