import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-4 px-[var(--space-page)] py-16">
      <h1 className="text-3xl font-semibold">{t("heading")}</h1>
      <p className="text-[var(--color-muted)]">{t("body")}</p>
      <Link href="/" className="text-[var(--color-forest)]">
        {t("home")}
      </Link>
    </section>
  );
}
