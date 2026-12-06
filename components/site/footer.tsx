import { Mail, MapPin, Phone } from "lucide-react";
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

/** Office details: icon on the first line, text beside it. */
const officeItem = "group flex items-start gap-2.5 hover:text-fg";
const officeIcon = "mt-[0.2em] size-4 shrink-0 text-fg-subtle transition-colors group-hover:text-brand-hi";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-1">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-12 lg:col-span-4">
          <Logo className="h-10" />
          <p className="mt-5 max-w-xs text-body-sm text-fg-muted">
            <span className="text-fg">{company.heroLeadHighlight}</span>
            <br />
            from our base in HCM City
          </p>
        </div>

        <nav aria-label="Services" className="md:col-span-4 lg:col-span-2">
          <h2 className="text-label text-fg-subtle">Services</h2>
          <ul className="list-chevron mt-4 grid gap-2.5 text-body-sm">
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
          <ul className="list-chevron mt-4 grid gap-2.5 text-body-sm">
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
            <a href={company.mapsUrl} target="_blank" rel="noreferrer" className={officeItem}>
              <MapPin aria-hidden strokeWidth={1.5} className={officeIcon} />
              <span>
                {company.address.street},
                <br />
                {company.address.locality}, {company.address.city}, {company.address.country}
                <span className="sr-only"> (opens Google Maps)</span>
              </span>
            </a>
            <a href={company.phoneHref} className={officeItem}>
              <Phone aria-hidden strokeWidth={1.5} className={officeIcon} />
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className={officeItem}>
              <Mail aria-hidden strokeWidth={1.5} className={officeIcon} />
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
            <a
              href="https://aws.amazon.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 self-start hover:text-fg sm:self-auto"
            >
              <span>Powered By</span>
              {/* Negative margin keeps the larger logo from making the footer bar taller. */}
              <AwsIcon className="-my-1.5 size-[27.2px] shrink-0" />
              <span className="sr-only"> AWS (opens in a new tab)</span>
            </a>
            <a
              href={company.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start hover:text-fg sm:self-auto"
            >
              <LinkedinIcon className="size-4" />
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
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

/** AWS logo mark (Simple Icons, CC0). */
function AwsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a2.098 2.098 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.878.44l1.133.358c.575.184.99.44 1.237.767.248.327.368.702.368 1.117 0 .343-.072.655-.208.926-.143.272-.335.511-.582.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zm1.517 4.214C19.04 18.49 15.272 19.51 12.01 19.51c-4.564 0-8.68-1.691-11.79-4.5-.248-.224-.024-.527.271-.352 3.36 1.955 7.51 3.136 11.798 3.136 2.89 0 6.065-.6 8.99-1.836.439-.191.806.288.375.599zm1.077-1.23c-.343-.44-2.275-.207-3.145-.103-.263.032-.303-.2-.064-.367 1.54-.104 4.063-.767 4.358-.408.296.368-.08 2.913-1.532 4.126-.223.192-.439.088-.335-.16.327-.814 1.061-2.649.718-3.088z" />
    </svg>
  );
}

/** YouTube's play-button mark (Simple Icons, CC0). Lucide 1.x no longer ships brand icons. */
/** LinkedIn "in" mark (Simple Icons, CC0). */
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
