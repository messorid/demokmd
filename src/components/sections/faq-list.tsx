/**
 * FAQ con <details>. Sin JavaScript: abre y cierra por HTML nativo, se
 * indexa completo y funciona con teclado sin que tengamos que reimplementar
 * el patrón de acordeón.
 */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-left font-semibold text-ink transition-colors duration-200 hover:text-accent-strong">
            <h3 className="text-[1.0625rem] leading-snug">{f.q}</h3>
            <span
              aria-hidden="true"
              className="mt-1 grid size-6 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition-transform duration-200 group-open:rotate-45"
            >
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="max-w-2xl pb-5 text-[0.9375rem] text-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
