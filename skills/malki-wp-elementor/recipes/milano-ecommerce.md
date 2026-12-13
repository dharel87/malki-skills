# Przepis: Milano (pełny sklep modowy WooCommerce)

**Co to jest:** kompletny, jasny sklep odzieżowy premium w stylu Nicolai Palmkvist —
**pełny WooCommerce** z szablonami Theme Buildera: Header, Homepage, Shop (archiwum),
karta produktu w pętli (loop-item), Single Product, About. Estetyka: biel, czarne
akcenty, duża display typografia (DM Sans) + czysty Inter, zdjęcia produktów na pełną
wysokość, side-cart, mikrointerakcje (quick-add, swap zdjęcia na hover).

**Podgląd na żywo:** https://template2.nicolaipalmkvist.com/
**Źródła** (w [`assets/milano-ecommerce/`](../assets/milano-ecommerce/)):
- Szablony `.json` (Theme Builder): `Header` (`type: header`), `Homepage`,
  `About us` (`page`), `Shop Page` (`product-archive`), `Product Listing` (`loop-item`),
  `Single Product` (`product`), `Footer`.
- **Pełny backup** (NIE kopiowany do skilla — duży): `Full-MILANO-SITE.wpress` (240 MB) —
  to backup **All-in-One WP Migration**, przywracasz całą witrynę (z WooCommerce, produktami,
  ACF, mediami), a nie import Elementora. Plik:
  `D:\OneDrive\Zlecenia\strony WWW\0 Nicolai\Full WEBSITEs\Milano Ecommerce Template\Full-MILANO-SITE.wpress`
- Wideo instruktażowe (26 MB, nie kopiowane): `Milan Template Installation Guide.mp4` (w tym folderze).
- **Wymaga:** Elementor **Pro** (Theme Builder, loop-grid/loop-item, woo-widgets,
  nested-tabs), **WooCommerce**, **ACF** (hover_image, material/care/warranty),
  Dynamic.ooo (`dce_visibility`), wtyczka swatchy wariantów (`wvs`).

## System marki

> Sklep jest **jasny** (odwrotnie niż większość ciemnych szablonów Nicolaia).

**Kolory:**
- Tło `#FFFFFF`, tekst/akcenty `#000000`, header `#000`/`#0A0A0A`.
- Hairline ramki: `#D8D8D8`, `#0F0F0F0F`, `#00000029`.
- Badge rabatu `#D93D4F` (czerwień), kropka „in stock" `rgb(57,204,143)` /
  low-stock `rgb(217,61,79)`. Side-cart remove `#E7ECE5`.

**Typografia:**
- `DM Sans` — display/nagłówki (600, często `uppercase`). Dominująca.
- `Inter` / `Inter Tight` — body, ceny, UI produktu, taby, formularze.

## Struktura globalna

**Header** (`type: header`, `position: absolute`, `z_index:9999`, sticky-effects):
3 kolumny 33/33/33 — nav-menu (DM Sans uppercase) po lewej, **logo na środku**, po prawej
ikona serca (wishlist) + **woocommerce-menu-cart** (side-cart auto-open) + hamburger
(mobile). Przezroczysty na hero, tło `#000` po scrollu (sticky effects offset 60).

**Footer** (`type: footer`) — w pliku `Footer.json`.

## Szablony WooCommerce (sedno)

### 1. Shop / archiwum (`type: product-archive`)
- **Sticky pasek kategorii** (`.shop-menu-container { position: sticky; top:47px }`):
  shortcode `[wc_product_categories]`, nieaktywne `rgba(0,0,0,.16)` → aktywne czarne.
- `loop-grid` (skin product, `current_query`, 3 kolumny, „Load More”), szablon karty =
  `Product Listing` (loop-item 822). Side-cart stylizowany CSS-em (456px, duże miniatury).

### 2. Karta produktu w pętli (`type: loop-item`, `Product Listing.json`)
- Tło kontenera = **dynamiczne zdjęcie produktu** (`woocommerce-product-image-tag`),
  `min-height:100vh`, radius 8.
- **Swap na hover:** drugie `image` z **ACF `hover_image`** ma `opacity:0`→`1` na hover
  (`background_hover_transition`), więc po najechaniu pokazuje drugie ujęcie.
- Badge **featured** (`[product_featured]`, biały, róg) + **discount** (`[product_discount]`,
  `#D93D4F`). **Quick Add** (`wc-add-to-cart`, klasa `.quick-add-atc`) ukryty, pojawia się
  na hover karty (`.loop-item-new:hover .quick-add-atc{ visibility:visible }`).
- Tytuł + cena (Inter 600); sale-price (`ins`) na czerwono, ceny w `row-reverse`.

### 3. Single Product (`type: product`, `Single Product.json`)
**Identyczny wzorzec jak w [recipes/fashion-template.md]** (wspólny komponent Nicolaia):
- Layout 50/50: **lewa kolumna sticky** (`.sticky-container-single`, `sticky_on: desktop`)
  z info, prawa = przewijana galeria (`[product_gallery]` desktop / natywne na mobile).
- breadcrumb, badge featured/discount, tytuł/cena (dynamic tagi Woo), opis.
- **nested-tabs** Material / Care / Warranty z **ACF** (`acf-text`).
- **Custom przycisk ATC** (`.atc-btn-wrapper` `#000`): tekst left + cena right, na hover
  tekst do środka, cena znika; natywny submit Woo ukryty. **Sticky pasek miniatur**
  (`.thumbnail-bar`, backdrop-blur). **Pigułki wariantów** (`.variations ul li`,
  `.selected`/`.disabled`). Sekcja „More Jerseys" = `loop-grid related_products`.

### 4. Homepage / About
- **Homepage** (`type: page`): hero „Confidence is the best outfit" (zdjęcie + overlay,
  „Shop this look"), **marquee „Free US shipping…”** (ten sam czysty CSS `.scroll-content`
  co GreenBird/Agenzi/Orange), sekcja **Best Sellers** (`loop-grid` + badge „BEST SELLER"),
  kolejne sekcje + CTA. Header/cart wbudowane.
- **About** (`type: page`): duże zdjęcie 75% + kolumna 25% z historią marki, **tabela
  „Stockists"** (miasta w 2 kolumnach z hairline-ramkami), dane kontaktowe.

## Powtarzalne komponenty (kopiuj między projektami)

- **Cały silnik sklepu** (loop-item z swap-on-hover ACF + quick-add, sticky shop menu,
  side-cart stylizowany, Single Product sticky 50/50, custom ATC, taby ACF) — **wspólny
  z Fashion Template**; to baza e-commerce Nicolaia.
- **Marquee** (czysty CSS `.scroll-content`) — wspólny z GreenBird/Agenzi/Orange.
- **Badge'y** featured/discount przez dynamic tagi; **kropka stanu magazynu**.
- **Transparentny sticky header** z logo na środku + side-cart.

## Import / pułapki

1. **Najpełniej:** przywróć `Full-MILANO-SITE.wpress` przez **All-in-One WP Migration**
   (Import → File) — dostajesz całą witrynę z produktami/ACF/mediami. To NIE jest import
   Elementora. (Patrz wideo `Installation Guide.mp4`.)
2. **Pojedyncze szablony:** importuj `.json` i przypisz w **Theme Builder** wg `type`
   (Header / Single Product / Product Archive / Loop Item / Page). Loop-item podłącz w
   loop-grid (template_id) na Shop i w „related”.
3. **Wymaga WooCommerce + ACF + swatche + Dynamic.ooo** — bez nich dynamic tagi puste,
   swap-on-hover/taby/quick-add nie działają.
4. Treść produktu pochodzi z WooCommerce/ACF (nie z Elementora) — edycja oferty w panelu
   produktu; pola `material/care/warranty/hover_image` to ACF.
5. Media → `template2.nicolaipalmkvist.com/...` — backup `.wpress` ściąga je; same JSON nie.

> **Pokrewieństwo:** Milano i [recipes/fashion-template.md] dzielą ten sam silnik produktu
> (Single Product + loop-item + side-cart CSS są niemal identyczne). Fashion to landing
> 1-produktowy z fullPage.js; Milano to pełny katalog sklepu. Przy nowym sklepie wyjść od Milano.
