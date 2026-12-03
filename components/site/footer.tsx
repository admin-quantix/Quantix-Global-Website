import Link from "next/link";
import { company } from "@/content/company";
import { services } from "@/content/services";

import { Logo } from "./logo";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/tech-stack", label: "Tech Stack" },
  { href: "/innovation", label: "Innovation Lab" },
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
              {company.address.street},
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
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p>Made with Claude Code, Powered By AWS Amplify</p>
            <a
              href={company.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start hover:text-fg sm:self-auto"
            >
              <YoutubeIcon className="size-4" />
              Youtube
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Baked in at build time (the site is a static export); the next deploy picks up a new year. */
function CopyrightYear() {
  return <>{new Date().getFullYear()}</>;
}

/** YouTube's play-button mark (Simple Icons, CC0). Lucide 1.x no longer ships brand icons. */
function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
