import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { getProductBySlug, products } from "@/content";
import { CONCEPTS, isConceptId } from "@/prototypes/model";
import { ConceptProduct } from "@/prototypes/views";
import type { Locale } from "@/types/catalogue";

export function generateStaticParams() {
  return CONCEPTS.flatMap((concept) =>
    products.map((product) => ({
      concept: concept.id,
      slug: product.slug,
    })),
  );
}

export default async function PrototypeProductPage({
  params,
}: {
  params: Promise<{ locale: string; concept: string; slug: string }>;
}) {
  const { locale, concept, slug } = await params;
  setRequestLocale(locale);
  const product = getProductBySlug(slug);

  if (!isConceptId(concept) || !product) {
    notFound();
  }

  return (
    <ConceptProduct
      concept={concept}
      locale={locale as Locale}
      product={product}
    />
  );
}
