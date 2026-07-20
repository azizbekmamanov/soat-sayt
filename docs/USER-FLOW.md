# Soat Sayt — User Flow / Sitemap

Saytning to'liq foydalanuvchi oqimi (bosqichma-bosqich). Sayt aynan shu struktura bo'yicha quriladi.

```
START
   │
   ▼
Landing Page
   │
   ├───────────────┐
   │               │
   ▼               ▼
Explore         Search
   │               │
   ▼               ▼
Catalog ◄──────────┘
   │
   ├───────────────┐
   │               │
Filter          Categories
   │               │
   └──────┬────────┘
          ▼
Product List
          │
          ▼
Quick Preview
          │
          ├──────────────┐
          │              │
          ▼              ▼
Wishlist      Product Detail
                         │
        ┌────────────────┼─────────────┐
        ▼                ▼             ▼
Specifications      Gallery       Reviews
        │                │             │
        └────────────────┼─────────────┘
                         ▼
                   Add to Cart
                         │
                         ▼
                     Shopping Cart
                         │
        ┌────────────────┴──────────────┐
        ▼                               ▼
Continue Shopping                 Checkout
                                        │
                                        ▼
                           Shipping Information
                                        │
                                        ▼
                              Payment Method
                                        │
                                        ▼
                               Order Review
                                        │
                                        ▼
                              Payment Success
                                        │
                                        ▼
                                 Order Tracking
                                        │
                                        ▼
                                      END
```

## Sahifalar / ekranlar ro'yxati

1. **Landing Page** — bosh sahifa
2. **Explore / Search** — ko'rish yoki qidirish
3. **Catalog** — katalog
4. **Filter / Categories** — filtr va kategoriyalar
5. **Product List** — mahsulotlar ro'yxati
6. **Quick Preview** — tez ko'rish (modal)
7. **Wishlist** — sevimlilar
8. **Product Detail** — mahsulot sahifasi (bu yerda hover zoom effekti)
   - Specifications — xususiyatlar
   - Gallery — rasmlar galereyasi
   - Reviews — sharhlar
9. **Add to Cart → Shopping Cart** — savatga qo'shish
10. **Checkout** — buyurtma berish
    - Shipping Information — yetkazib berish
    - Payment Method — to'lov usuli
    - Order Review — buyurtmani tekshirish
    - Payment Success — to'lov muvaffaqiyatli
    - Order Tracking — buyurtmani kuzatish

## Dizayn eslatmalari
- Rang palitrasi: yashil dark-to-light (`#051F20` → `#DAF1DE`)
- Product Detail'da: hover zoom (3D model YOQ, real-vaqt strelka YOQ)
- Admin panel: sotuvchi mahsulot + rasm qo'shadi
