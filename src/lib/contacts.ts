export const CONTACT_LINKS = {
  telegram: {
    href: "https://t.me/SviridenkoAD",
    label: "Telegram",
    value: "@artemsviridenko",
  },
  whatsapp: {
    href: "https://wa.me/79312965613",
    label: "WhatsApp",
    value: "+7 931 296-56-13",
  },
  prodoctorov: {
    href: "https://prodoctorov.ru/moskva/vrach/725471-sviridenko/",
    label: "ПроДокторов",
    value: "Отзывы и рейтинг",
  },
  instagram: {
    href: "https://www.instagram.com/vi.sage/",
    label: "Instagram",
    value: "@vi.sage",
  },
  email: {
    href: "mailto:dr.artemsviridenko@gmail.com",
    label: "Email",
    value: "dr.artemsviridenko@gmail.com",
  },
} as const;

export const HOME_CONTACT_ITEMS = [
  CONTACT_LINKS.telegram,
  CONTACT_LINKS.whatsapp,
  CONTACT_LINKS.prodoctorov,
  CONTACT_LINKS.instagram,
  CONTACT_LINKS.email,
] as const;

export function isExternalHref(href: string) {
  return href.startsWith("http");
}
