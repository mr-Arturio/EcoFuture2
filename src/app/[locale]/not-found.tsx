import { getTranslations } from "next-intl/server";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="site-root site">
      <SiteHeader />
      <main id="content" className="flex-1">
        <section className="balanced-not-found">
          <div className="balanced-wrap">
            <h1>{t("heading")}</h1>
            <p>{t("body")}</p>
            <Link className="proto-btn proto-btn-forest" href="/">
              {t("home")}
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
