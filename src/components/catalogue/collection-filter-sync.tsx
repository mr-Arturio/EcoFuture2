"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function CollectionFilterSync({ validIds }: { validIds: string[] }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    function sync() {
      const raw = searchParams.get("collection");
      const collection = raw && validIds.includes(raw) ? raw : null;
      const cards =
        document.querySelectorAll<HTMLElement>("[data-collections]");
      const seen = new Set<string>();
      let visible = 0;

      cards.forEach((card) => {
        const collections = card.dataset.collections?.split(/\s+/) ?? [];
        const match = !collection || collections.includes(collection);
        card.hidden = !match;
        const slug = card.dataset.productSlug;
        if (match && slug && !seen.has(slug)) {
          seen.add(slug);
          visible += 1;
        }
      });

      const empty = document.querySelector<HTMLElement>(
        "[data-catalogue-empty]",
      );
      if (empty) empty.hidden = visible > 0;

      const count = document.querySelector<HTMLElement>(
        "[data-catalogue-count]",
      );
      if (count) {
        count.textContent = String(visible);
        const label = count.parentElement?.querySelector(
          "[data-catalogue-count-label]",
        );
        if (label) {
          const locale = document.documentElement.lang === "en" ? "en" : "uk";
          if (locale === "en") {
            label.textContent = visible === 1 ? "product" : "products";
          } else {
            const mod10 = visible % 10;
            const mod100 = visible % 100;
            label.textContent =
              mod10 === 1 && mod100 !== 11
                ? "товар"
                : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
                  ? "товари"
                  : "товарів";
          }
        }
      }

      document
        .querySelectorAll<HTMLElement>("[data-collection-id]")
        .forEach((link) => {
          const id = link.dataset.collectionId;
          if (collection && id === collection) {
            link.setAttribute("aria-current", "page");
          } else if (id) {
            link.removeAttribute("aria-current");
          }
        });

      if (collection) {
        document
          .querySelectorAll<HTMLElement>(
            ".balanced-filter-rail .catalogue-tree-link",
          )
          .forEach((link) => {
            if (!link.dataset.collectionId) {
              link.removeAttribute("aria-current");
            }
          });
      }
    }

    sync();
    const grid = document.querySelector(".balanced-grid");
    if (!grid) return;
    const observer = new MutationObserver(sync);
    observer.observe(grid, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [searchParams, validIds]);

  return null;
}
