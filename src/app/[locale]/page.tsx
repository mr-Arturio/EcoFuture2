import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo";
import type { AppLocale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return buildPageMetadata({
    locale: locale as AppLocale,
    href: "/",
    title: t("homeTitle"),
    description: t("homeDescription"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-6 px-[var(--space-page)] py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-forest)]">
        {t("eyebrow")}
      </p>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
        {t("heading")}
      </h1>
      <p className="max-w-2xl text-lg text-[var(--color-muted)]">{t("body")}</p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/shop/"
          className="rounded-[var(--radius-sm)] bg-[var(--color-forest)] px-4 py-2 text-white no-underline"
        >
          {t("catalogueCta")}
        </Link>
        <Link
          href="/contact/"
          className="rounded-[var(--radius-sm)] border border-[var(--color-forest)] px-4 py-2 no-underline"
        >
          {t("contactCta")}
        </Link>
      </div>
    </section>
  );
}
