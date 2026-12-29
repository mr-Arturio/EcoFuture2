import { company } from "@/content/company";
import type { Locale } from "@/types/catalogue";

const labels = {
  viber: { uk: "Viber", en: "Viber" },
} as const;

const viberHref = `viber://chat?number=${encodeURIComponent("+380689743040")}`;

function ViberIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.1 3.2c-4.4 0-8 3.1-8 7.4 0 2.3 1.1 4.3 2.9 5.7v3.1l2.8-1.5c.7.2 1.5.3 2.3.3 4.4 0 8-3.1 8-7.6s-3.6-7.4-8-7.4Zm3.7 10.3c-.2.5-1 .9-1.4 1-.4 0-.8.2-2.6-.5-2.2-.9-3.6-3.1-3.7-3.3-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l.9-1.1c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.4 0 .2 0 .8-.3 1.3Z" />
    </svg>
  );
}

export function PrototypeSocials({ locale }: { locale: Locale }) {
  return (
    <a
      className="proto-social"
      href={viberHref}
      aria-label={`${labels.viber[locale]} ${company.phoneDisplay}`}
      title={labels.viber[locale]}
    >
      <ViberIcon />
    </a>
  );
}
