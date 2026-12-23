import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./language-switcher";

export async function SiteHeader() {
  const t = await getTranslations("nav");

  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-ivory)]">
      <div className="mx-auto flex min-h-[var(--header-height)] max-w-6xl items-center justify-between gap-4 px-[var(--space-page)]">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <Image
            src="/brand/logo.webp"
            alt="EcoFuture"
            width={48}
            height={48}
            priority
          />
          <span className="text-lg font-semibold tracking-tight">
            EcoFuture
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/shop/">{t("catalogue")}</Link>
          <Link href="/contact/">{t("contact")}</Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}
