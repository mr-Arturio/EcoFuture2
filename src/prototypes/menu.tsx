"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { Link } from "@/i18n/navigation";

export function PrototypeHeaderBar({
  concept,
  brand,
  nav,
  catalogueHref,
  homeHref,
  catalogueLabel,
  contactLabel,
  menuLabel,
  closeLabel,
}: {
  concept: string;
  brand: React.ReactNode;
  nav: React.ReactNode;
  catalogueHref: string;
  homeHref: string;
  catalogueLabel: string;
  contactLabel: string;
  menuLabel: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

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
    <>
      <div className={`${concept}-header-inner`}>
        {brand}
        {nav}
        <div className="proto-header-tools">
          <div className="proto-lang-mobile">
            <LanguageSwitcher />
          </div>
          <button
            ref={buttonRef}
            className="proto-menu-btn"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? closeLabel : menuLabel}
          </button>
        </div>
      </div>
      {open ? (
        <div id={panelId} className="proto-mobile-panel glass-surface">
          <Link href={homeHref} onClick={() => setOpen(false)}>
            EcoFuture
          </Link>
          <Link href={catalogueHref} onClick={() => setOpen(false)}>
            {catalogueLabel}
          </Link>
          <a href="#contacts" onClick={() => setOpen(false)}>
            {contactLabel}
          </a>
          <div className="proto-lang-menu">
            <LanguageSwitcher />
          </div>
        </div>
      ) : null}
    </>
  );
}
