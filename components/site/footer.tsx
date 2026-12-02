import Link from "next/link";
import { company, fullAddress } from "@/content/company";
import { services } from "@/content/services";

import { Logo } from "./logo";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/tech-stack", label: "Tech Stack" },
  { href: "/innovation", label: "Innovation" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-1">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-12 lg:col-span-4">
          <Logo className="h-10" />
          <p className="mt-5 max-w-xs text-body-sm text-fg-muted">
            {company.summary} {company.address.city}, {company.address.country}.
          </p>
        </div>

        <nav aria-label="Services" className="md:col-span-4 lg:col-span-2">
          <h2 className="text-label text-fg-subtle">Services</h2>
          <ul className="mt-4 grid gap-2.5 text-body-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="link-underline text-fg-muted hover:text-fg">
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-4 lg:col-span-2">
          <h2 className="text-label text-fg-subtle">Company</h2>
          <ul className="mt-4 grid gap-2.5 text-body-sm">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline text-fg-muted hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4 lg:col-span-4">
          <h2 className="text-label text-fg-subtle">Office</h2>
          <address className="mt-4 grid gap-2.5 text-body-sm text-fg-muted not-italic">
            <a href={company.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-fg">
              {company.address.street}
              <br />
              {company.address.locality}, {company.address.city}, {company.address.country}
              <span className="sr-only"> (opens Google Maps)</span>
            </a>
            <a href={company.phoneHref} className="hover:text-fg">
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="hover:text-fg">
              {company.email}
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-5 text-meta text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {company.name}. All rights reserved.
          </p>
          <p aria-label={`Office location: ${fullAddress}`}>
            HCMC · {company.coordinates}
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Cached with Cache Components so the page stays prerendered; refreshes when the cache revalidates. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
