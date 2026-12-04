import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { BlueprintGround } from "@/components/blueprint/blueprint-ground";
import { Button } from "@/components/ui/button";
import { company } from "@/content/company";
import { EngineeredTitle } from "./engineered-title";
import { SectionIndex } from "./section";

export function PrimaryCta({ href, children, size = "lg" }: { href: string; children: React.ReactNode; size?: "lg" | "default" }) {
  return (
    <Button asChild size={size} variant="accent">
      <Link href={href}>
        {children}
        <ArrowRight
          aria-hidden
          strokeWidth={1.5}
          className="transition-transform duration-200 group-hover/button:translate-x-0.5"
        />
      </Link>
    </Button>
  );
}

export function SecondaryCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Button asChild size="lg" variant="outline">
      <Link href={href}>{children}</Link>
    </Button>
  );
}

/** Closing call to action used on every page. */
export function CtaBand({
  title = "Have a system to build? Let's scope it.",
  body = company.responsePromise,
  label = "Start a project",
  index = "→",
}: {
  title?: string;
  body?: string;
  label?: string;
  index?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line">
      <BlueprintGround fade={false} density={0.6} className="inset-0 opacity-70" />
      <div className="shell relative grid gap-10 py-20 md:py-28 lg:grid-cols-12 lg:items-end lg:gap-6">
        <div className="lg:col-span-7">
          <SectionIndex index={index} label="Next step" />
          <h2 id="cta-title" className="headline-engineered text-h1-engineered mt-6">
            <EngineeredTitle>{title}</EngineeredTitle>
          </h2>
          <p className="mt-6 max-w-[52ch] text-body-lg text-fg-muted">{body}</p>
        </div>
        <div className="flex flex-col gap-6 lg:col-span-5 lg:items-end">
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <PrimaryCta href="/contact">{label}</PrimaryCta>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${company.email}`}>
                <Mail aria-hidden strokeWidth={1.5} />
                {company.email}
              </a>
            </Button>
          </div>
          <ul className="text-meta flex flex-wrap gap-x-5 gap-y-1 text-fg-subtle lg:justify-end">
            <li>Free initial consultation</li>
            <li>24/7 monitoring for managed cloud</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
