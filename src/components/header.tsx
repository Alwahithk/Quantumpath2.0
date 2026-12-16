"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { mainNav, consultationHref } from "@/lib/site";
import { serviceGroups } from "@/lib/services";

const navLink = "flex min-h-11 items-center rounded-lg px-2.5 text-sm font-semibold transition-colors hover:bg-mist hover:text-royal";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);
  const servicesToggle = useRef<HTMLButtonElement>(null);
  const servicesNav = useRef<HTMLLIElement>(null);

  function closeMenus() {
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => {
      const active = document.activeElement;
      if (desktop.matches && (mobilePanel.current?.contains(active) || active === mobileToggle.current)) {
        servicesToggle.current?.focus();
      } else if (!desktop.matches && servicesNav.current?.contains(active)) {
        mobileToggle.current?.focus();
      }
      closeMenus();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  useEffect(closeMenus, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const content = Array.from(document.querySelectorAll<HTMLElement>("body > main, body > footer"));
    const previousInert = content.map((element) => element.inert);
    document.body.style.overflow = "hidden";
    content.forEach((element) => { element.inert = true; });
    return () => {
      document.body.style.overflow = previousOverflow;
      content.forEach((element, index) => { element.inert = previousInert[index]; });
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      closeMenus();
      (mobileOpen ? mobileToggle : servicesToggle).current?.focus();
    }
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !servicesNav.current?.contains(event.target)) setServicesOpen(false);
    }
    document.addEventListener("keydown", escape);
    if (servicesOpen) document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [servicesOpen, mobileOpen]);

  return (
    <header className={`sticky top-0 z-50 border-b bg-white transition-shadow ${scrolled || mobileOpen ? "border-line shadow-sm" : "border-transparent"}`}>
      <a href="#main" onClick={closeMenus} className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-lg focus:bg-navy focus:p-3 focus:text-white">
        Skip to content
      </a>
      <div className="container-qp flex h-[72px] items-center justify-between gap-3">
        <Logo onNavigate={closeMenus} />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map(({ label, href }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
              const services = href === "/services";
              return (
                <li key={href} ref={services ? servicesNav : undefined}
                  className={services ? "flex items-center" : undefined}
                  onBlur={services ? (event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
                  } : undefined}>
                  <Link href={href} onClick={closeMenus} aria-current={pathname === href ? "page" : undefined}
                    className={`${navLink} ${active ? "bg-mist text-royal" : "text-navy"}`}>
                    {label}
                  </Link>
                  {services && (
                    <>
                      <button ref={servicesToggle} type="button" aria-expanded={servicesOpen} aria-controls="desktop-services"
                        aria-label="Service categories" onClick={() => setServicesOpen((open) => !open)}
                        className="grid size-11 place-items-center rounded-lg text-royal hover:bg-mist">
                        <ChevronDown aria-hidden className={`size-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                      </button>
                      <div id="desktop-services" hidden={!servicesOpen}
                        className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] animate-menu-in overflow-y-auto border-y border-line bg-white py-6 shadow-lg">
                        <div className="container-qp">
                          <div className="grid grid-cols-4 gap-5">
                            {serviceGroups.map(({ id, title, icon: Icon, services }) => (
                              <div key={id}>
                                <p className="flex items-center gap-2 font-display font-extrabold text-navy"><Icon aria-hidden className="size-5 shrink-0 text-royal" />{title}</p>
                                <ul className="mt-3">
                                  {services.map((service) => (
                                    <li key={service.slug}>
                                      <Link href={`/services/${service.slug}`} onClick={() => {
                                        if (pathname === `/services/${service.slug}`) servicesToggle.current?.focus();
                                        closeMenus();
                                      }} className={navLink}
                                        aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}>{service.title}</Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          <Link href="/services" onClick={() => {
                            if (pathname === "/services") servicesToggle.current?.focus();
                            closeMenus();
                          }} className="mt-4 inline-flex min-h-11 items-center rounded-lg px-3 font-semibold text-royal hover:bg-mist">View All Services</Link>
                        </div>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link href={consultationHref} onClick={closeMenus}
            className="hidden min-h-11 items-center rounded-xl bg-royal px-4 text-sm font-semibold text-white hover:bg-royal-700 sm:inline-flex lg:hidden xl:inline-flex">
            Discuss Your Project
          </Link>
          <button ref={mobileToggle} type="button" aria-expanded={mobileOpen} aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"} onClick={() => setMobileOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-xl border border-line text-navy lg:hidden">
            {mobileOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" ref={mobilePanel} hidden={!mobileOpen}
        className="h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-line bg-white lg:hidden">
        {mobileOpen && (
          <nav aria-label="Mobile" className="container-qp space-y-2 py-4">
            {mainNav.map(({ label, href }) => (
              <div key={href} className="border-b border-line pb-2">
                <Link href={href} onClick={() => {
                  if (pathname === href) mobileToggle.current?.focus();
                  closeMenus();
                }} aria-current={pathname === href ? "page" : undefined} className={navLink}>
                  {href === "/services" ? "View All Services" : label}
                </Link>
                {href === "/services" && serviceGroups.map(({ id, title, icon: Icon, services }) => (
                  <details key={id} className="group ml-2 border-l border-line pl-3">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg text-sm font-semibold text-navy">
                      <Icon aria-hidden className="size-4 shrink-0 text-royal" />{title}
                      <ChevronDown aria-hidden className="ml-auto size-4 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="pb-2">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link href={`/services/${service.slug}`} onClick={() => {
                            if (pathname === `/services/${service.slug}`) mobileToggle.current?.focus();
                            closeMenus();
                          }} className={navLink} aria-current={pathname === `/services/${service.slug}` ? "page" : undefined}>{service.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            ))}
            <Link href={consultationHref} onClick={() => {
              if (pathname === "/contact") mobileToggle.current?.focus();
              closeMenus();
            }} className="mt-4 flex min-h-11 items-center justify-center rounded-xl bg-royal px-4 font-semibold text-white">Discuss Your Project</Link>
          </nav>
        )}
      </div>
    </header>
  );
}
