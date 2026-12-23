import type { LocalizedString } from "@/types/catalogue";

export const company = {
  brand: "EcoFuture",
  legalName: "ТОВ «УНАВА ФАСТ»",
  phoneDisplay: "+38 (068) 974 30 40",
  phoneHref: "tel:+380689743040",
  phoneSecondaryDisplay: "0681270146",
  phoneSecondaryHref: "tel:+380681270146",
  email: "ecofutureukr@gmail.com",
  address: {
    uk: "вул. Київська 12, Вишневе, Київська обл., 08132",
    en: "12 Kyivska Street, Vyshneve, Kyiv region, 08132",
  } satisfies LocalizedString,
  hours: {
    uk: "Пн–Пт: 8:00–18:00, Сб: 9:00–12:00",
    en: "Mon–Fri: 8:00–18:00, Sat: 9:00–12:00",
  } satisfies LocalizedString,
  mapUrl:
    "https://maps.google.com/?q=%D0%B2%D1%83%D0%BB.+%D0%9A%D0%B8%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B0+12,+%D0%92%D0%B8%D1%88%D0%BD%D0%B5%D0%B2%D0%B5",
} as const;
