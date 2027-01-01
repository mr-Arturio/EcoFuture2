import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { CONCEPTS, isConceptId } from "@/prototypes/model";
import { ConceptHome } from "@/prototypes/views";
import type { Locale } from "@/types/catalogue";

export function generateStaticParams() {
  return CONCEPTS.map((concept) => ({ concept: concept.id }));
}

export default async function PrototypeHomePage({
  params,
}: {
  params: Promise<{ locale: string; concept: string }>;
}) {
  const { locale, concept } = await params;
  setRequestLocale(locale);

  if (!isConceptId(concept)) {
    notFound();
  }

  return <ConceptHome concept={concept} locale={locale as Locale} />;
}
