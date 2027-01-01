import { company } from "@/content/company";
import type { Locale } from "@/types/catalogue";
import { PrototypeHeader } from "./prototype-header";
import type { ConceptId } from "./model";

const labels = {
  contacts: { uk: "Контакти", en: "Contact" },
  phone: { uk: "Телефон", en: "Phone" },
  email: { uk: "Електронна пошта", en: "Email" },
  address: { uk: "Адреса", en: "Address" },
  hours: { uk: "Години роботи", en: "Hours" },
} as const;

export function ConceptHeader({
  concept,
  locale,
}: {
  concept: ConceptId;
  locale: Locale;
}) {
  return <PrototypeHeader concept={concept} locale={locale} />;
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
      <div className="balanced-wrap balanced-footer-grid">
        <div className="balanced-footer-brand">
          <p className="natural-kicker natural-kicker-ochre">
            {labels.contacts[locale]}
          </p>
          <p className="balanced-footer-name">EcoFuture</p>
          <p>{company.legalName}</p>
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
          <p>{company.address[locale]}</p>
          <p className="balanced-footer-label">{labels.hours[locale]}</p>
          {company.hours[locale].map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
    </footer>
  );
}
