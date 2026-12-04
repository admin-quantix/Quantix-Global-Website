/**
 * Page-title text in the home hero's style (app/page.tsx): bold up to the last comma or question
 * mark, light after it, and the final punctuation in brand red. A title with no break is all bold.
 * `lightFrom` overrides the split: the title turns light from that text on.
 * Pair it with the `headline-engineered text-h1-engineered` classes on the heading element.
 */
export function EngineeredTitle({ children, lightFrom }: { children: React.ReactNode; lightFrom?: string }) {
  if (typeof children !== "string") return children;

  const at = lightFrom ? children.indexOf(lightFrom) : -1;
  if (at > 0) return render(children.slice(0, at).trimEnd(), children.slice(at));

  // Greedy: splits at the last break, so "Web, mobile, desktop, | and the systems…" keeps the list bold.
  const split = children.match(/^(.*[,?])\s+(.+)$/);
  return split ? render(split[1], split[2]) : render(children, "");
}

function render(lead: string, rest: string) {
  return (
    <>
      <span className="font-bold">{rest ? lead : withAccent(lead)}</span>
      {rest && (
        <>
          {" "}
          <span className="font-light">{withAccent(rest)}</span>
        </>
      )}
    </>
  );
}

/** Wraps a closing . ? or ! in the brand-red accent. */
function withAccent(text: string) {
  const end = text.match(/[.?!]$/);
  if (!end) return text;
  return (
    <>
      {text.slice(0, -1)}
      <span className="headline-accent">{end[0]}</span>
    </>
  );
}
