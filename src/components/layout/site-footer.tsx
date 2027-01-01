import Image from "next/image";
import { getLocale } from "next-intl/server";
import { company } from "@/content/company";
import { categoryHref } from "@/content/categories";
import { Link } from "@/i18n/navigation";
import { asLocale } from "@/lib/site-content";
import { PriceListButton } from "./price-list-button";

const labels = {
  contacts: { uk: "Контакти", en: "Contact" },
  menu: { uk: "Меню", en: "Menu" },
  home: { uk: "Головна", en: "Home" },
  products: { uk: "Продукція", en: "Products" },
  cups: { uk: "Стакани", en: "Paper cups" },
  plates: { uk: "Тарілки", en: "Paper plates" },
  sets: { uk: "Набори", en: "Picnic sets" },
  phone: { uk: "Телефон", en: "Phone" },
  email: { uk: "Електронна пошта", en: "Email" },
  address: { uk: "Адреса", en: "Address" },
  hours: { uk: "Години роботи", en: "Hours" },
} as const;

export async function SiteFooter() {
  const locale = asLocale(await getLocale());

  return (
    <footer id="contacts" className="proto-footer balanced-footer">
      <div className="balanced-wrap site-footer-grid">
        <div className="balanced-footer-brand">
          <p className="natural-kicker natural-kicker-ochre">
            {labels.contacts[locale]}
          </p>
          <Link
            href="/"
            className="balanced-footer-logo"
            aria-label="EcoFuture"
          >
            <Image
              src="/brand/logo.webp"
              alt="EcoFuture"
              width={96}
              height={96}
            />
          </Link>
          <p>{company.legalName}</p>
          <p>
            <PriceListButton
              locale={locale}
              className="proto-btn proto-btn-ochre"
            />
          </p>
        </div>
        <div>
          <p className="balanced-footer-label">{labels.menu[locale]}</p>
          <p>
            <Link className="balanced-footer-link" href="/">
              {labels.home[locale]}
            </Link>
          </p>
          <p>
            <Link className="balanced-footer-link" href="/shop/">
              {labels.products[locale]}
            </Link>
          </p>
          <p>
            <Link
              className="balanced-footer-link"
              href={categoryHref(["paper_cups"])}
            >
              {labels.cups[locale]}
            </Link>
          </p>
          <p>
            <Link
              className="balanced-footer-link"
              href={categoryHref(["paper_plates"])}
            >
              {labels.plates[locale]}
            </Link>
          </p>
          <p>
            <Link
              className="balanced-footer-link"
              href={categoryHref(["sets"])}
            >
              {labels.sets[locale]}
            </Link>
          </p>
        </div>
        <div>
          <p className="balanced-footer-label">{labels.phone[locale]}</p>
          <p>
            <a className="balanced-footer-link" href={company.phoneHref}>
              {company.phoneDisplay}
            </a>
          </p>
          <p>
            <a
              className="balanced-footer-link"
              href={company.phoneSecondaryHref}
            >
              {company.phoneSecondaryDisplay}
            </a>
          </p>
          <p className="balanced-footer-label">{labels.email[locale]}</p>
          <p>
            <a
              className="balanced-footer-link"
              href={`mailto:${company.email}`}
            >
              {company.email}
            </a>
          </p>
        </div>
        <div>
          <p className="balanced-footer-label">{labels.address[locale]}</p>
          <p>
            <a
              className="balanced-footer-link"
              href={company.mapUrl}
              rel="noreferrer"
            >
              {company.address[locale]}
            </a>
          </p>
          <p className="balanced-footer-label">{labels.hours[locale]}</p>
          {company.hours[locale].map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </footer>
  );
}
