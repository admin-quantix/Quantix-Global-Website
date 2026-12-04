import { Reveal } from "@/components/motion/reveal";
import { ScrollHeading } from "@/components/motion/scroll-heading";
import { cn } from "@/lib/utils";

/** `02 // CAPABILITIES`: the mono section index used throughout (DESIGN.md §4). */
export function SectionIndex({
  index,
  label,
  className,
  as: Tag = "p",
  id,
}: {
  index: string;
  label: string;
  className?: string;
  as?: "p" | "h2";
  id?: string;
}) {
  return (
    <Tag id={id} className={cn("text-label", className)}>
      <span aria-hidden className="text-brand-hi">{index}</span>
      <span className="text-fg-subtle">
        <span aria-hidden>{" // "}</span>
        {label}
      </span>
    </Tag>
  );
}

/**
 * Standard section: full-bleed hairline on top, sticky index in the left margin rail at ≥1280px,
 * asymmetric title / lead header, then content. Without a title, the index label is the heading,
 * so the document outline never skips a level.
 */
export function Section({
  id,
  index,
  label,
  title,
  lead,
  children,
  className,
  surface = false,
}: {
  id?: string;
  index: string;
  label: string;
  title?: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  surface?: boolean;
}) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("border-t border-line", surface && "bg-surface-1", className)}
    >
      <div className="shell grid gap-y-8 py-16 md:py-24 xl:grid-cols-12 xl:gap-x-6 xl:py-32">
        <div className="xl:col-span-2">
          <SectionIndex
            index={index}
            label={label}
            as={title ? "p" : "h2"}
            id={title ? undefined : headingId}
            className="xl:sticky xl:top-28"
          />
        </div>
        <div className="min-w-0 xl:col-span-10">
          {(title || lead) && (
            <Reveal as="header" className="grid gap-6 lg:grid-cols-10 lg:items-end lg:gap-x-6">
              {title && (
                <ScrollHeading id={headingId} className="text-h2 lg:col-span-6">
                  {title}
                </ScrollHeading>
              )}
              {lead && <p className="max-w-[60ch] text-body text-fg-muted lg:col-span-4">{lead}</p>}
            </Reveal>
          )}
          {children && <div className={cn((title || lead) && "mt-12 md:mt-16")}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
