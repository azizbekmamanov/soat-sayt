# Soat Sayt — Design Brief (Master)

Premium luxury watch marketplace. Uslub: **Apple × Rolev × Aesop × Porsche Design** — premium, minimal, timeless, expensive.

## Yondashuv (tartib)
Avval to'liq UX arxitektura, keyin wireframe, keyin UI/kod. Kodni birdan yozmaymiz.
Har sahifa (Landing, Catalog, Product, Checkout...) alohida bosqichda kodlanadi — uslub bir xil qoladi.

## ✅ RANG — QAROR QILINDI: Variant B (rasmiy design system)

- Background `#07130F`
- Surface `#0E241C`
- Cards `#143126`
- Primary `#1F4D3B` (Dark Emerald — asosiy brend identifikatsiyasi)
- **Gold Accent `#C8A74E`** — EKSKLYUZIV luxury aksent
- Text `#F8F7F4`
- Muted Text `#B9B9B9`

**Gold qoidasi:** gold ikkilamchi rang EMAS, faqat eksklyuziv aksent. Interfeysning ~2–5% ida ishlatiladi
— premium harakatlar, highlight'lar, interaktiv holatlar uchun. HECH QACHON katta gold fon yoki
gold-og'ir seksiya YO'Q. Umumiy his: luxury soat brendlari — timeless, elegant, minimalist (oddiy e-commerce EMAS).

## ✅ TEXNOLOGIYA — QAROR QILINDI

**Framework:** Next.js 15 (App Router) + TypeScript
**Frontend:** React, Tailwind CSS, Framer Motion, shadcn/ui, Lucide Icons
**Backend:** Next.js Route Handlers, Prisma ORM, PostgreSQL, Better Auth (yoki Auth.js)
**Storage:** Cloudinary yoki Supabase Storage
**Payments:** ❌ HOZIRCHA YO'Q. Zakaz → Telegram botga yuboriladi (sotuvchiga xabar). Bot token ADMIN PANELDAN sozlanadi (kodga yozilmaydi).
**Admin:** Role-Based Admin Panel — Product Management, Orders, Bot token sozlash. Dashboard/Customers/Analytics keyinroq.
  - ⚠️ **Admin login oddiy foydalanuvchiga KO'RINMASIN** — maxfiy/alohida URL (masalan /admin), navigatsiyada link yo'q.
**MVP scope (hozircha):** ishlaydigan frontend + backend + admin panel + Telegram-bot orqali zakaz. To'lov/checkout keyin (mijoz roziligidan so'ng).
**Arxitektura:** Modular Monolith
**Responsive:** Desktop + Tablet + Mobile
**SEO:** Full SEO optimized | **Performance:** 90+ Lighthouse | **Animation:** Apple-level micro-interactions

## Dizayn qoidalari
- Generic e-commerce layout ISHLATILMAYDI
- Har seksiya aniq maqsadga ega
- Whitespace ko'p
- Animatsiyalar nafis (elegant)
- Desktop va mobil FARQ qiladi, lekin bir xil komponentlar

## Ishlab chiqilishi kerak bo'lgan spetsifikatsiya (20 bosqich)
1. Information Architecture
2. User Journey
3. UX Flowchart
4. Sitemap
5. Desktop Wireframes
6. Mobile Wireframes
7. Component Hierarchy
8. Responsive Strategy
9. Navigation System
10. Product Catalog UX
11. Product Detail UX
12. Cart UX
13. Checkout UX
14. Wishlist UX
15. Search UX
16. Filter UX
17. Motion Design Plan
18. Microinteractions
19. Design Tokens
20. Accessibility

## Fayllar
- [USER-FLOW.md](USER-FLOW.md) — to'liq foydalanuvchi oqimi
- [LAYOUT-DESKTOP.md](LAYOUT-DESKTOP.md) — bosh sahifa desktop
- [LAYOUT-CATALOG.md](LAYOUT-CATALOG.md) — katalog
- [LAYOUT-PRODUCT.md](LAYOUT-PRODUCT.md) — mahsulot sahifasi
- [LAYOUT-MOBILE.md](LAYOUT-MOBILE.md) — mobil

---

## Ma'lumotnoma: to'liq design-spec prompti (user bergan)

```text
You are the Lead UX Architect and Senior Product Designer for a luxury watch marketplace.
Your task is NOT to generate code.
First create the complete UX architecture.
Think like Apple, Rolex, Porsche Design and Aesop.
The website must feel premium, minimal, timeless and expensive.

Brand colors:
Background #07130F
Surface #0E241C
Cards #143126
Primary #1F4D3B
Gold Accent #C8A74E
Text #F8F7F4
Muted Text #B9B9B9

Rules:
- Do not use generic ecommerce layouts.
- Every section must have a purpose.
- Use whitespace generously.
- Animations must be elegant.
- Desktop and mobile layouts should be different while sharing the same components.

Create in order: (20 bosqich yuqorida ko'rsatilgan)
Use Mermaid diagrams wherever possible.
Every screen must be described in detail before any code is written.
Do not generate React, HTML, CSS or JavaScript.
Output = professional design specification document.
```
