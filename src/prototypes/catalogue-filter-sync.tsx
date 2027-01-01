"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

function matchesCard(card: HTMLElement, filter: string) {
  if (filter === "all") return true;
  const categories = card.dataset.categories?.split(" ").filter(Boolean) ?? [];
  const collections =
    card.dataset.collections?.split(" ").filter(Boolean) ?? [];
  return categories.includes(filter) || collections.includes(filter);
}

function CatalogueFilterSyncInner({ validIds }: { validIds: string[] }) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("filter");
  const filter = requested && validIds.includes(requested) ? requested : "all";

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(
      ".balanced-catalogue-browser",
    );
    if (!root) return;

    root.dataset.filter = filter;
    document.getElementById("balanced-filter-preload")?.remove();
    root
      .querySelector(".balanced-mosaic-slot")
      ?.toggleAttribute("hidden", filter !== "all");

    const visible = [
      ...root.querySelectorAll<HTMLElement>(".balanced-card"),
    ].filter((card) => matchesCard(card, filter)).length;

    root
      .querySelector(".balanced-empty")
      ?.toggleAttribute("hidden", visible > 0);
    root
      .querySelectorAll<HTMLElement>("[data-filter-id]")
      .forEach((control) => {
        if (control.dataset.filterId === filter) {
          control.setAttribute("aria-current", "page");
        } else {
          control.removeAttribute("aria-current");
        }
      });
  }, [filter]);

  return null;
}

export function CatalogueFilterSync({ validIds }: { validIds: string[] }) {
  return (
    <Suspense fallback={null}>
      <CatalogueFilterSyncInner validIds={validIds} />
    </Suspense>
  );
}
