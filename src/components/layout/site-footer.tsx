import { getLocale, getTranslations } from "next-intl/server";
import { company } from "@/content/company";
import type { Locale } from "@/types/catalogue";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const locale = (await getLocale()) as Locale;

  return (
    <footer className="mt-auto border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-[var(--space-page)] py-8 text-sm text-[var(--color-muted)]">
        <p className="font-medium text-[var(--color-charcoal)]">EcoFuture</p>
        <p>{t("note")}</p>
        <p>
          <a href={company.phoneHref}>{company.phoneDisplay}</a>
          {" · "}
          <a href={`mailto:${company.email}`}>{company.email}</a>
        </p>
        <p>{company.address[locale]}</p>
      </div>
    </footer>
  );
}
