import type { Metadata } from "next";
import { BlueprintGround } from "@/components/blueprint/blueprint-ground";
import { PrimaryCta, SecondaryCta } from "@/components/site/cta";
import { SectionIndex } from "@/components/site/section";
import { EngineeredTitle } from "@/components/site/engineered-title";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="relative overflow-hidden">
      <BlueprintGround />
      <div className="shell relative flex min-h-[70vh] flex-col justify-center pt-28 pb-20">
        <SectionIndex index="404" label="Not found" />
        <h1 id="nf-title" className="headline-engineered text-h1-engineered mt-6 max-w-[18ch]">
          <EngineeredTitle>{"This drawing isn't in the set."}</EngineeredTitle>
        </h1>
        <p className="mt-6 max-w-[48ch] text-body-lg text-fg-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <PrimaryCta href="/">Back to home</PrimaryCta>
          <SecondaryCta href="/contact">Contact us</SecondaryCta>
        </div>
      </div>
    </section>
  );
}
