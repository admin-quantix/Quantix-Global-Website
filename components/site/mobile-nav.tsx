"use client";

import { ArrowRight, Menu } from "lucide-react";
import { m } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { easeQuint } from "@/components/motion/motion-provider";
import { Button } from "@/components/ui/button";
import { Dialog } from "radix-ui";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import { company, nav } from "@/content/company";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

export function MobileNav({ pathname }: { pathname: string }) {
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  // The menu closes whenever the page changes. A link click alone can't be relied on: the page
  // transition (page-transition.tsx) prevents the click's default, so SheetClose skips its own close.
  const [openOn, setOpenOn] = useState<string | null>(null);

  return (
    <Sheet open={openOn === pathname} onOpenChange={(open) => setOpenOn(open ? pathname : null)}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon-sm" className="lg:hidden" aria-label="Open menu">
          <Menu strokeWidth={1.5} />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto border-line bg-surface-1 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <div className="flex h-16 items-center border-b border-line px-4">
          <Dialog.Title className="text-label text-fg-subtle">Menu</Dialog.Title>
          <SheetDescription className="sr-only">Site navigation and contact details</SheetDescription>
        </div>

        <nav aria-label="Mobile" className="px-4 py-6">
          <ul className="flex flex-col">
            {nav.map((item, i) => (
              <m.li
                key={item.href}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, delay: 0.05 + i * 0.028, ease: easeQuint }}
                className="border-b border-line"
              >
                <SheetClose asChild>
                  <Link
                    href={item.href}
                    aria-current={active(item.href) ? "page" : undefined}
                    className="flex items-baseline gap-4 py-3.5 text-h3 text-fg-muted transition-colors hover:text-fg aria-[current=page]:text-fg"
                  >
                    <span className="text-label text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                </SheetClose>
                {item.href === "/services" && (
                  <ul className="-mt-1 mb-3 ml-10 flex flex-col">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <SheetClose asChild>
                          <Link
                            href={`/services/${s.slug}`}
                            className={cn(
                              "block py-2 text-body-sm text-fg-muted hover:text-fg",
                              active(`/services/${s.slug}`) && "text-fg"
                            )}
                          >
                            {s.title}
                          </Link>
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                )}
              </m.li>
            ))}
          </ul>

          <SheetClose asChild>
            <Button asChild size="lg" className="mt-8 w-full justify-between">
              <Link href="/contact">
                Contact Us
                <ArrowRight aria-hidden strokeWidth={1.5} />
              </Link>
            </Button>
          </SheetClose>

          <dl className="mt-8 grid gap-4 text-body-sm">
            <div>
              <dt className="text-label text-fg-subtle">Email</dt>
              <dd>
                <a href={`mailto:${company.email}`} className="text-fg hover:text-brand-hi">
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-label text-fg-subtle">Phone</dt>
              <dd>
                <a href={company.phoneHref} className="text-fg hover:text-brand-hi">
                  {company.phone}
                </a>
              </dd>
            </div>
          </dl>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
