# Przepis: Boat Website (Black Beard) — hero z wyszukiwarką + inwentarz

**Typ:** *zestaw szablonów* (folder „Part WEBSITE") — hero strony dealera łodzi z
**wyszukiwarką inwentarza**, mega-menu (popup) i dedykowaną **stroną wyników wyszukiwania**.
Estetyka: ciemne, kinowe zdjęcie/wideo łodzi na wodzie, serifowy hero (Prata) dwukolorowy
(biały + żółto-limonkowy akcent), żółte CTA. Mocno z **rodziny Agenzi** (Prata+Cabin,
`arrow-green-btn`, `btn-icon`, popup submenu) — tu zastosowane do searchowalnego katalogu.

**Podgląd na żywo:** https://lightsteelblue-raccoon-767783.hostingersite.com/boat-redesign/
**Źródła** (w [`assets/boat-template/`](../assets/boat-template/)):
- `Boat template.json` — hero (`type: page`): tło + nav + serif H1 + **widget `search`** +
  rząd kategorii (New/Used/Financing/Service) z numerami i strzałkami.
- `Boet template - with mobile header.json` — wariant z osobnym headerem mobilnym (hamburger).
- `Desktop - Submenu.json` — mega-menu (`type: popup`) z `.arrow-green-btn` (lista usług/kategorii).
- `Mobile - Submenu.json` — menu mobilne (`type: popup`) z `.btn-icon` „Reach out".
- `Search Results - Boat template.json` — **strona wyników** (`type: search-results`):
  nagłówek zapytania + `media-carousel` + opinie (testimoniale). Poppins.
- **Wymaga Elementor Pro** (popup, Theme Builder search-results, search widget). Brak JS/efektów.

## System marki
- Ciemne, kinowe tła (zdjęcie/wideo łodzi) + overlay; akcent **żółto-limonkowy** (CTA,
  drugi wers nagłówka, strzałki); tekst biały.
- Fonty: **Prata** — serif display hero („Find the Boat That / Fits Your Dream Life”);
  **Cabin** — nav/UI/kategorie; DM Sans pomocniczo; **Poppins** — strona wyników.

## Co jest tu wartościowe (wzorce)
1. **Hero z wyszukiwarką inwentarza** — natywny widget `search` wpięty w hero (pasek
   „Search for boat model") + pod spodem **rząd kategorii z licznikami** (New boats (01),
   Used boats (02), Boat Financing (03), Boat service (04)) jako linki ze strzałkami.
   Wzorzec dla każdej strony „katalog/inwentarz z wyszukiwaniem” (auta, nieruchomości, łodzie).
2. **Dedykowana strona wyników** (`type: search-results`, Theme Builder) — własny layout
   wyników zamiast domyślnego motywu: nagłówek zapytania + `media-carousel` + sekcja zaufania
   (opinie). Rzadkie i przydatne — pokazuje jak Nicolai przejmuje wygląd `search.php`.
3. **Mega-menu / mobile submenu w popupie** — identyczny wzorzec jak Agenzi: hamburger/link →
   dynamic tag `popup`; desktop = panel z `.arrow-green-btn`, mobile = lista + `.btn-icon`.
   Patrz [components.md](../components.md) §7.
4. **Dwa warianty headera** (desktop / z mobilnym) — do wyboru przy składaniu strony.

## Reużyte komponenty (rodzina Agenzi)
- `.arrow-green-btn` (okrągła ramkowana strzałka, hover invert) — mega-menu, jak Agenzi/Nordicus.
- `.btn-icon` (CTA z kółkiem-ikoną) — mobile submenu „Reach out". [components.md](../components.md) §1.
- **Prata + Cabin** — ten sam duet co Agenzi (serif display + grotesk UI).
- Popup submenu (fadeIn) — [components.md](../components.md) §7.

## Import / pułapki
- Importuj `.json`; przypisz w **Theme Builder**: hero jako szablon strony/sekcji, **Search
  Results** jako szablon wyników wyszukiwania (warunek: Search Results), popupy podłącz pod
  dynamic tagi `popup` w nav (desktop submenu + mobile hamburger).
- **Wyszukiwarka** działa na natywnym WP search (lub WooCommerce/CPT, jeśli łodzie to produkty/
  custom post type) — skonfiguruj typ przeszukiwanych treści po stronie WP.
- Brak efektów JS — to layout + szablony; „życie" (parallax, marquee) dołóż z innych przepisów.
- Liczniki kategorii (01–04) są statyczne w treści — zaktualizuj ręcznie lub dynamicznie.
- Media → `lightsteelblue-raccoon-767783.hostingersite.com/...` — podmień po imporcie.

> **Pokrewieństwo:** komponentowo brat [recipes/agenzi-template.md] (Prata/Cabin,
> arrow-green-btn, popup submenu). Unikatowy wkład: **hero-search + szablon wyników
> wyszukiwania** — wzorzec dla stron typu „przeszukiwalny inwentarz/katalog”.
