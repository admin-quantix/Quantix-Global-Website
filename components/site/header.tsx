"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, LayoutGroup, m, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { easeQuint } from "@/components/motion/motion-provider";
import { Button } from "@/components/ui/button";
import { nav } from "@/content/company";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

const itemClass =
  "relative inline-flex h-9 items-center gap-1 rounded-md px-3 text-sm text-fg-muted transition-colors hover:text-fg aria-[current=page]:text-fg data-[active=true]:text-fg";

function ActiveBar() {
  return (
    <m.span
      layoutId="nav-active"
      aria-hidden
      className="absolute inset-x-3 -bottom-[14px] h-px bg-brand-hi"
    />
  );
}

function ServicesMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const schedule = (next: boolean, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), delay);
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && schedule(true, 80)}
      onPointerLeave={(e) => e.pointerType === "mouse" && schedule(false, 140)}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      {/* "Services" goes to /services/ like every other nav item; the chevron opens the menu
          (it also opens on mouse hover). */}
      <div className="flex items-center">
        <Link
          href="/services"
          className={cn(itemClass, "pr-1")}
          data-active={active}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          Services
          {active && <ActiveBar />}
        </Link>
        <button
          ref={buttonRef}
          type="button"
          className="inline-flex h-9 w-6 items-center justify-center rounded-md text-fg-muted transition-colors hover:text-fg"
          aria-label="Show services"
          aria-expanded={open}
          aria-controls="services-menu"
          onClick={() => {
            window.clearTimeout(timer.current);
            setOpen((v) => !v);
          }}
        >
          <ChevronDown
            aria-hidden
            strokeWidth={1.5}
            className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="services-menu"
            initial={{ opacity: 0, y: -6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.985 }}
            transition={{ duration: 0.18, ease: easeQuint }}
            style={{ transformOrigin: "top left" }}
            className="absolute top-full left-0 w-[560px] pt-[15px]"
          >
            <ul className="cells grid-cols-2 overflow-hidden rounded-b-xl bg-surface-1">
              <li className="col-span-2 !bg-surface-1">
                <Link
                  href="/services"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2"
                >
                  <span>
                    <span className="block text-sm font-medium text-fg">All services</span>
                    <span className="block text-body-sm text-fg-muted">
                      Capabilities, delivery process and cloud platforms
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg"
                  />
                </Link>
              </li>
              {services.map((service) => (
                <li key={service.slug} className="!bg-surface-1 last:col-span-2">
                  <Link
                    href={`/services/${service.slug}`}
                    onClick={() => setOpen(false)}
                    className="block h-full px-5 py-4 transition-colors hover:bg-surface-2"
                  >
                    <span className="text-label text-brand-hi">{service.index}</span>
                    <span className="mt-1 block text-sm font-medium text-fg">{service.title}</span>
                    <span className="mt-0.5 block text-body-sm text-fg-muted">{service.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Reads the route, so it renders inside a Suspense boundary (Cache Components). */
export function Header() {
  return <HeaderView pathname={usePathname()} />;
}

/** Pure view; also used as the Suspense fallback with an empty pathname. */
export function HeaderView({ pathname }: { pathname: string }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scrollScale = useSpring(scrollYProgress, { stiffness: 320, damping: 38, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Separate frosted glass layer so backdrop-filter fades smoothly instead of popping at 8px. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 border-b border-line bg-bg/85 backdrop-blur-md transition-opacity duration-300 ease-quint supports-[backdrop-filter]:bg-bg/70",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />
      {/* 1px blueprint scroll progress hairline */}
      <m.div
        aria-hidden
        style={{ scaleX: scrollScale }}
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-brand-hi/80 transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="Quantix Global home" className="-m-1 rounded-md p-1">
          <Logo className="h-9" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <LayoutGroup id="primary-nav">
            <ul className="flex items-center gap-0.5">
              <li>
                <ServicesMenu active={isActive("/services")} />
              </li>
              {nav.slice(1).map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={itemClass}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                      {active && <ActiveBar />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden pr-3 sm:inline-flex">
            <Link href="/contact">
              Contact Us
              <ArrowRight
                aria-hidden
                strokeWidth={1.5}
                className="transition-transform duration-200 group-hover/button:translate-x-0.5"
              />
            </Link>
          </Button>
          <MobileNav pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
