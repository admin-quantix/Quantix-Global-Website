import { Reveal } from "@/components/motion/reveal";
import { cloudPlatforms } from "@/content/services";

/** AWS / Azure / GCP cells with mono monograms (text, not third-party logos). */
export function PlatformGrid() {
  return (
    <ul className="cells overflow-hidden rounded-xl md:grid-cols-3">
      {cloudPlatforms.map((p, i) => (
        <li key={p.code} data-spotlight className="flex">
          <Reveal className="flex w-full flex-col p-6 md:p-8" delay={i * 0.09}>
            <span className="text-meta flex size-12 items-center justify-center rounded-md border border-line-strong bg-surface-1 font-medium text-fg">
              {p.code}
            </span>
            <h3 className="mt-8 text-h4">{p.title}</h3>
            <p className="mt-2 text-body-sm text-fg-muted">{p.body}</p>
            <ul className="mt-6 grid gap-2 border-t border-line pt-5">
              {p.bullets.map((b) => (
                <li key={b} className="text-meta flex items-center gap-2.5 text-fg-muted">
                  <span aria-hidden className="h-px w-3 bg-line-input" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
