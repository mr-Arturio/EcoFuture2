import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { company } from "@/content/company";
import { buildPageMetadata } from "@/lib/seo";
import type { AppLocale } from "@/i18n/routing";
import type { Locale } from "@/types/catalogue";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return buildPageMetadata({
    locale: locale as AppLocale,
    href: "/contact/",
    title: t("contactTitle"),
    description: t("contactDescription"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const typedLocale = ((await getLocale()) as Locale) ?? (locale as Locale);

  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-6 px-[var(--space-page)] py-12">
      <h1 className="text-3xl font-semibold">{t("heading")}</h1>
      <p className="text-[var(--color-muted)]">{t("intro")}</p>
      <dl className="grid gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-6">
        <div>
          <dt className="text-sm text-[var(--color-muted)]">{t("phone")}</dt>
          <dd>
            <a href={company.phoneHref}>{company.phoneDisplay}</a>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-[var(--color-muted)]">{t("email")}</dt>
          <dd>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-[var(--color-muted)]">{t("address")}</dt>
          <dd>
            <a href={company.mapUrl} rel="noreferrer">
              {company.address[typedLocale]}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-[var(--color-muted)]">{t("hours")}</dt>
          <dd>{company.hours[typedLocale]}</dd>
        </div>
      </dl>
    </section>
  );
}
