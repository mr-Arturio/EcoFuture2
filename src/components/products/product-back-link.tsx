"use client";

import { Link } from "@/i18n/navigation";
import type { Locale } from "@/types/catalogue";

export function ProductBackLink({ locale }: { locale: Locale }) {
  return (
    <Link
      className="balanced-back"
      href="/shop/"
      onClick={(event) => {
        try {
          const referrer = document.referrer;
          if (!referrer) return;
          const url = new URL(referrer);
          if (url.origin !== window.location.origin) return;
          const path = url.pathname.replace(/^\/en(?=\/)/, "") || "/";
          if (
            path.startsWith("/product-category/") ||
            path.startsWith("/shop")
          ) {
            event.preventDefault();
            window.history.back();
          }
        } catch {
          // Keep the catalogue fallback.
        }
      }}
    >
      {locale === "uk" ? "Назад до каталогу" : "Back to catalogue"}
    </Link>
  );
}
