import { ArrowUpRight, Check } from "lucide-react";
import { BlueprintGround } from "@/components/blueprint/blueprint-ground";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/site/contact-icons";
import { Reveal } from "@/components/motion/reveal";
import { SectionIndex } from "@/components/site/section";
import { company, fullAddress } from "@/content/company";
import { pageMetadata } from "@/lib/seo";
import { EngineeredTitle } from "@/components/site/engineered-title";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Tell us what you're building. Free initial consultation. ${company.responsePromise} ${fullAddress}.`,
  path: "/contact",
});

const rowClass = "grid grid-cols-[1.25rem_1fr] content-start gap-x-4 gap-y-1.5 p-6 md:p-8";
const termClass = "col-span-2 grid grid-cols-subgrid items-center text-label text-fg-subtle";

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-title" className="relative overflow-hidden">
      <BlueprintGround className="inset-x-0 top-0 h-[480px]" />
      <div className="shell relative pt-28 pb-20 md:pt-36 md:pb-28">
        <SectionIndex index="M" label="Contact" />
        <h1 id="contact-title" className="headline-engineered text-h1-engineered mt-6">
          <EngineeredTitle>{"Let's start the conversation."}</EngineeredTitle>
        </h1>
        <p className="mt-6 max-w-[52ch] text-body-lg text-fg-muted">
          Tell us what you&apos;re building. The first consultation is free, and {company.responsePromise.charAt(0).toLowerCase() + company.responsePromise.slice(1)}
        </p>

        {/* Each cell is one <div> holding a <dt>/<dd> pair (the only nesting a <dl> allows); the icon
            sits inside the <dt>, and a subgrid keeps every <dd> aligned under its label. */}
        <dl className="cells mt-12 overflow-hidden rounded-xl md:grid-cols-2 xl:grid-cols-4">
          {[
            { icon: MailIcon, label: "Email", value: company.email, href: `mailto:${company.email}` },
            { icon: PhoneIcon, label: "Phone", value: company.phone, href: company.phoneHref },
          ].map((row, idx) => (
            <Reveal key={row.label} spotlight delay={idx * 0.075} className={rowClass}>
              <dt className={termClass}>
                <row.icon aria-hidden strokeWidth={1.5} className="size-5 text-fg-subtle" />
                {row.label}
              </dt>
              <dd className="col-start-2">
                <a href={row.href} className="link-underline text-body-lg break-all text-fg">
                  {row.value}
                </a>
              </dd>
            </Reveal>
          ))}
          <Reveal spotlight delay={0.15} className={rowClass}>
            <dt className={termClass}>
              <MapPinIcon aria-hidden strokeWidth={1.5} className="size-5 text-fg-subtle" />
              Office
            </dt>
            <dd className="col-start-2 text-fg">
              <address className="not-italic">
                {company.address.street},
                <br />
                {company.address.locality}, {company.address.city}, {company.address.country}
              </address>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-body-sm text-fg-muted hover:text-fg"
              >
                <span className="link-underline">View on Google Maps</span>
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </dd>
          </Reveal>
          <Reveal spotlight delay={0.225} className={rowClass}>
            <dt className={termClass}>
              <ClockIcon aria-hidden strokeWidth={1.5} className="size-5 text-fg-subtle" />
              Business hours
            </dt>
            <dd className="col-start-2 grid gap-3 text-body-sm">
              {company.hours.map((h) => (
                <p key={h.days} className="grid gap-0.5">
                  <span className="text-fg-muted">{h.days}</span>
                  <span className="text-meta text-fg">{h.time}</span>
                </p>
              ))}
            </dd>
          </Reveal>
        </dl>

        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-label text-fg-subtle">Why choose us</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-x-12">
              {company.whyUs.map((w) => (
                <li key={w} className="flex items-center gap-3 text-body-sm text-fg">
                  <span className="flex size-5 items-center justify-center rounded-full border border-line-strong">
                    <Check aria-hidden strokeWidth={2} className="size-3 text-brand-hi" />
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <p className="text-meta text-fg-subtle">{company.coordinates}</p>
        </div>
      </div>
    </section>
  );
}
