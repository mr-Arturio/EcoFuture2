"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { company } from "@/content/company";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/types/catalogue";
import { prototypeCatalogue, prototypeHome, type ConceptId } from "./model";
import { PrototypeLangToggle } from "./prototype-lang-toggle";
import { PrototypeSocials } from "./prototype-socials";

const labels = {
  home: { uk: "Головна", en: "Home" },
  products: { uk: "Продукція", en: "Products" },
  contact: { uk: "Зв’язатися", en: "Contact" },
  menu: { uk: "Меню", en: "Menu" },
  close: { uk: "Закрити", en: "Close" },
} as const;

export function PrototypeHeader({
  concept,
  locale,
}: {
  concept: ConceptId;
  locale: Locale;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const homeHref = prototypeHome(concept);
  const catalogueHref = prototypeCatalogue(concept);
  const onHome = pathname === homeHref || pathname === `/prototypes/${concept}`;
  const onProducts =
    pathname.startsWith(`/prototypes/${concept}/catalogue`) ||
    pathname.startsWith(`/prototypes/${concept}/product`);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="proto-site-header">
      <div className="proto-site-header-inner">
        <div className="proto-site-header-brand">
          <Link
            href={homeHref}
            className="proto-site-brand"
            aria-label="EcoFuture"
          >
            <Image
              src="/brand/logo.webp"
              alt="EcoFuture"
              width={96}
              height={96}
              priority
            />
          </Link>
          <a className="proto-site-phone" href={company.phoneHref}>
            {company.phoneDisplay}
          </a>
        </div>
        <div className="proto-site-header-end">
          <nav className="proto-site-nav" aria-label="Prototype">
            <Link href={homeHref} aria-current={onHome ? "page" : undefined}>
              {labels.home[locale]}
            </Link>
            <Link
              href={catalogueHref}
              aria-current={onProducts ? "page" : undefined}
            >
              {labels.products[locale]}
            </Link>
            <a href="#contacts">{labels.contact[locale]}</a>
          </nav>
          <PrototypeLangToggle locale={locale} />
          <PrototypeSocials locale={locale} />
          <div className="proto-header-tools">
            <button
              ref={buttonRef}
              className="proto-menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? labels.close[locale] : labels.menu[locale]}
            </button>
          </div>
        </div>
      </div>
      <div
        id={panelId}
        className="proto-mobile-panel proto-site-mobile-panel"
        data-open={open ? "" : undefined}
        inert={!open}
        aria-hidden={!open}
      >
        <Link
          href={homeHref}
          aria-current={onHome ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {labels.home[locale]}
        </Link>
        <Link
          href={catalogueHref}
          aria-current={onProducts ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {labels.products[locale]}
        </Link>
        <a href="#contacts" onClick={() => setOpen(false)}>
          {labels.contact[locale]}
        </a>
        <a href={company.phoneHref} onClick={() => setOpen(false)}>
          {company.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
