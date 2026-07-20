// Eksklyuziv taklif (aksiya) — faqat aktiv bo'lganda bosh sahifada ko'rsatiladi.
// Faza 4'da buni admin panel boshqaradi. Aksiya bo'lmasa: activeOffer = null.
// Soxta chegirma YOZILMAYDI — faqat haqiqiy aksiya.

export type Offer = {
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
};

export const activeOffer: Offer | null = {
  title: "Eksklyuziv taklif",
  text: "Tanlangan kolleksiyalar uchun maxsus shartlar. Cheklangan muddat.",
  ctaLabel: "Taklifni ko'rish",
  ctaHref: "/catalog?collection=limited",
};
