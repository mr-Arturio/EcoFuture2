"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { company } from "@/content/company";
import { categoryHref } from "@/content/categories";
import { Link, usePathname } from "@/i18n/navigation";
import { claims } from "@/lib/site-content";
import type { Locale } from "@/types/catalogue";
import { LangToggle } from "./lang-toggle";
import { ViberLink } from "./viber-link";

const labels = {
  home: { uk: "Головна", en: "Home" },
  products: { uk: "Продукція", en: "Products" },
  cups: { uk: "Стакани", en: "Paper cups" },
  plates: { uk: "Тарілки", en: "Paper plates" },
  sets: { uk: "Набори", en: "Picnic sets" },
  related: { uk: "Супутні товари", en: "Related products" },
  contact: { uk: "Зв’язатися", en: "Contact" },
  menu: { uk: "Меню", en: "Menu" },
  close: { uk: "Закрити", en: "Close" },
  submenu: { uk: "Категорії продукції", en: "Product categories" },
} as const;

const productLinks = [
  { href: categoryHref(["paper_cups"]), label: labels.cups },
  { href: categoryHref(["paper_plates"]), label: labels.plates },
  { href: categoryHref(["sets"]), label: labels.sets },
  { href: "/shop/", label: labels.related },
] as const;

export function SiteHeaderClient({
  locale,
  priceAction,
  mobilePriceAction,
}: {
  locale: Locale;
  priceAction: ReactNode;
  mobilePriceAction: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const panelId = useId();
  const submenuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const submenuButtonRef = useRef<HTMLButtonElement>(null);
  const productsDismissedRef = useRef(false);

  function openProducts() {
    productsDismissedRef.current = false;
    setProductsOpen(true);
  }

  function closeProducts() {
    productsDismissedRef.current = true;
    setProductsOpen(false);
  }
  const onHome = pathname === "/";
  const onProducts =
    pathname.startsWith("/shop") ||
    pathname.startsWith("/product/") ||
    pathname.startsWith("/product-category/");
  const onContact = pathname.startsWith("/contact");

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
        closeProducts();
        if (productsRef.current?.contains(document.activeElement)) {
          submenuButtonRef.current?.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="proto-site-header">
      <div className="proto-site-header-inner">
        <div className="proto-site-header-brand">
          <Link href="/" className="proto-site-brand" aria-label="EcoFuture">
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
          <nav
            className="proto-site-nav"
            aria-label={locale === "uk" ? "Основна навігація" : "Primary"}
          >
            <Link href="/" aria-current={onHome ? "page" : undefined}>
              {labels.home[locale]}
            </Link>
            <div
              ref={productsRef}
              className="site-nav-products"
              onMouseEnter={openProducts}
              onMouseLeave={() => {
                productsDismissedRef.current = false;
                setProductsOpen(false);
              }}
              onFocusCapture={() => {
                if (!productsDismissedRef.current) openProducts();
              }}
              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(event.relatedTarget as Node)
                ) {
                  productsDismissedRef.current = false;
                  setProductsOpen(false);
                }
              }}
            >
              <Link
                href="/shop/"
                aria-current={onProducts ? "page" : undefined}
              >
                {labels.products[locale]}
              </Link>
              <button
                ref={submenuButtonRef}
                className="site-nav-submenu-btn"
                type="button"
                aria-expanded={productsOpen}
                aria-controls={submenuId}
                aria-label={labels.submenu[locale]}
                onClick={() => {
                  if (productsOpen) closeProducts();
                  else openProducts();
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    openProducts();
                  }
                }}
              >
                <span aria-hidden="true">▾</span>
              </button>
              <div
                id={submenuId}
                className="site-nav-submenu"
                data-open={productsOpen ? "" : undefined}
                hidden={!productsOpen}
              >
                {productLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setProductsOpen(false)}
                  >
                    {item.label[locale]}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/#about">{claims.aboutCta[locale]}</Link>
            <Link
              href="/contact/"
              aria-current={onContact ? "page" : undefined}
            >
              {labels.contact[locale]}
            </Link>
          </nav>
          {priceAction}
          <LangToggle locale={locale} />
          <ViberLink locale={locale} />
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
          href="/"
          aria-current={onHome ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {labels.home[locale]}
        </Link>
        <Link
          href="/shop/"
          aria-current={onProducts ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {labels.products[locale]}
        </Link>
        {productLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="site-mobile-sublink"
            onClick={() => setOpen(false)}
          >
            {item.label[locale]}
          </Link>
        ))}
        <Link href="/#about" onClick={() => setOpen(false)}>
          {claims.aboutCta[locale]}
        </Link>
        <Link
          href="/contact/"
          aria-current={onContact ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {labels.contact[locale]}
        </Link>
        <a href={company.phoneHref} onClick={() => setOpen(false)}>
          {company.phoneDisplay}
        </a>
        <div onClick={() => setOpen(false)}>{mobilePriceAction}</div>
      </div>
    </header>
  );
}
