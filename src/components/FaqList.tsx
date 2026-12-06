import type { Faq } from "@/content/faq";
import { Reveal } from "./motion";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <Reveal key={f.q} delay={0.04 * i} y={16}>
          <details className="group rounded-3xl border border-card-border bg-surface p-5 open:bg-blush/60">
            <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
              {f.q}
              <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-track transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-3 leading-relaxed text-ink-soft">{f.a}</div>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
