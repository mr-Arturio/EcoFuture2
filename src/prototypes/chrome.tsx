import Image from "next/image";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { company } from "@/content/company";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/types/catalogue";
import { PrototypeHeaderBar } from "./menu";
import {
  claims,
  prototypeCatalogue,
  prototypeHome,
  type ConceptId,
} from "./model";

export function ConceptHeader({
  concept,
  locale,
}: {
  concept: ConceptId;
  locale: Locale;
}) {
  const homeHref = prototypeHome(concept);
  const catalogueHref = prototypeCatalogue(concept);

  return (
    <header className={`${concept}-header glass-surface`}>
      <PrototypeHeaderBar
        concept={concept}
        catalogueHref={catalogueHref}
        homeHref={homeHref}
        catalogueLabel={claims.catalogueCta[locale]}
        contactLabel={claims.contactCta[locale]}
        menuLabel={locale === "uk" ? "Меню" : "Menu"}
        closeLabel={locale === "uk" ? "Закрити" : "Close"}
        brand={
          <Link href={homeHref} className={`${concept}-brand`}>
            <Image src="/brand/logo.webp" alt="EcoFuture" width={40} height={40} />
            EcoFuture
          </Link>
        }
        nav={
          <nav className={`${concept}-nav`} aria-label="Prototype">
            <Link href={catalogueHref}>{claims.catalogueCta[locale]}</Link>
            <a href="#contacts">{claims.contactCta[locale]}</a>
            <LanguageSwitcher />
          </nav>
        }
      />
    </header>
  );
}

export function ConceptFooter({
  locale,
  concept,
}: {
  locale: Locale;
  concept: ConceptId;
}) {
  return (
    <footer id="contacts" className={`proto-footer ${concept}-footer`}>
      <div className="natural-wrap">
        <p>
          <strong>EcoFuture</strong> · {company.legalName}
        </p>
        <p>
          <a href={company.phoneHref}>{company.phoneDisplay}</a>
          {" · "}
          <a href={company.phoneSecondaryHref}>{company.phoneSecondaryDisplay}</a>
        </p>
        <p>
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
        <p>{company.address[locale]}</p>
        <p>{company.hours[locale]}</p>
      </div>
    </footer>
  );
}
