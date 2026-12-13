# Przepis: Fashion Template (Puffer Jacket) — „latające" produkty + sklep

**Co to jest:** efektowny landing modowy w stylu Nicolai Palmkvist, gdzie podczas
przewijania kolejne produkty (kurtki) **„przelatują" po ekranie** między pozycjami,
a **tło zmienia kolor** sekcja po sekcji. Pełnoekranowy scroll oparty o **fullPage.js**.
Druga część = pełna **strona produktu WooCommerce** (sticky info + przewijana galeria,
custom przycisk Add-to-Cart, pigułki wariantów/rozmiarów, powiązane produkty).

**Podglądy na żywo:**
- Landing: https://maroon-tapir-346920.hostingersite.com/fashion-puffer-jacket/
- Produkt (WooCommerce): https://template2.nicolaipalmkvist.com/product/orange-puffer-jacket/

**Źródła** (w [`assets/fashion-template/`](../assets/fashion-template/)):
- `Puffer Jacket Template.json` — **pełny landing** (header + treść + slider fullPage).
- `Puffer Jacket - Slider Only.json` — **sam silnik slidera** (do osadzenia/nauki).
- `Single Product Page Puffer Jacket.json` — szablon **strony produktu** (`type: product`).
- Wideo poglądowe (54 MB, nie kopiowane do skilla):
  `D:\OneDrive\Zlecenia\strony WWW\0 Nicolai\Full WEBSITEs\Fashion template\Fashion template.mp4`

**Wymaga:** Elementor **Pro**, **WooCommerce**, **fullPage.js** (CDN 4.0.20), **ACF**
(pola material/care/warranty), Dynamic.ooo (`dce_visibility`), wtyczka swatchy wariantów
(`wvs`), nested-tabs/loop-grid (Pro). To najbardziej „wtyczkowy" z dotychczasowych przepisów.

## System marki

> Inaczej niż Oak/GreenBird — tu kolory są **żywe i zmienne**, sterowane JS-em, nie ciemne.

**Kolory:**
- Kolory tła per sekcja (tablica w JS `bgColors`): `#e86c13` (pomarańcz), `#2a2a2a`
  (grafit), `#bac3c9` (zimny szary), `#b30000` (czerwień).
- Bazowy gradient warstwy wizualnej: `linear-gradient(135deg,#c64011 41%,#e6632f 100%)`.
- Winieta: `radial-gradient(circle at center, transparent 30%, rgba(0,0,0,.5) 110%)`.
- Tekst na landingu: `#FFFFFF`. Przyciski: białe tło + tekst `#000`, hover tło
  pomarańcz (`#E86C13`/`#FF7400`). Półprzezroczyste elementy UI: `#0000004F`.
- Strona produktu (jasna): tło `#FFFFFF`, tekst `#000`, akcenty: ATC `#16975F`
  (zielony), badge wyróżnienia `#DB4103`, badge rabatu `#D93D4F`, kropka „in stock"
  `rgb(57,204,143)` / low-stock `rgb(217,61,79)`.

**Typografia:**
- Landing: **Montserrat** (nagłówki/ceny, 600) + **DM Sans** (body, przyciski, menu, 500).
- Strona produktu: **Inter** / **Inter Tight** (400–700).

## Sygnaturowy efekt: „flight path" slider (fullPage.js)

Mechanizm (cały kod w `Puffer Jacket - Slider Only.json`, sekcje „custom code"):

1. **3 nakładające się warstwy** `position: fixed`:
   - `#bg-container.fixed-visual-layer` — tło (kolor zmieniany JS-em) + winieta `::before`.
   - `#bg-container` zawiera **wszystkie obrazy produktów** jako `image`, każdy z
     `_element_id: jacket-0..N` i klasą `jacket-img` (wszystkie `position: absolute`).
   - `#fullpage.fullpage-wrapper` — N pustych kontenerów `.section` (po jednym na produkt);
     to one napędzają scroll fullPage.js.
   - (Opcjonalnie) `.fixed-ui-layer` — stała warstwa tekstu/CTA, `pointer-events:none`
     poza linkami/przyciskami.
2. **CSS = „silnik przejść".** `.jacket-img{ transition: all 1s cubic-bezier(.25,1,.5,1) }`
   + cztery stany pozycji:
   - `.state-main` — bohater na środku (`top:55% left:50%`, `scale` z formuły
     `clamp(1, 2.5 - (100vw/600px), 1.8)`, `z-index:10`, bez bluru).
   - `.state-preview` — miniatura w rogu (`top:89% left:92% scale .25 blur 3px`).
   - `.state-past` — wylatuje w górę-lewo (`top:-15% left:15% scale .1 opacity 0`).
   - `.state-future` — schowany za pozycją preview (`opacity 0 scale .1`).
   - Warianty `@media` dla tabletu/mobile (przesuwają preview/future).
3. **JS.** Ładuje fullPage.js z CDN, inicjuje `new fullpage('#fullpage', {autoScrolling,
   scrollingSpeed:800, fitToSection, css3, easingcss3})`. W `onLeave(origin,destination)`:
   ustawia `bgContainer.style.background = bgColors[index]` i przeklasowuje każdy obraz:
   `i===index → state-main`, `i===index+1 → state-preview`, `i<index → state-past`,
   reszta → `state-future`. Efekt: produkty „przelatują", tło płynnie zmienia kolor.

> Liczba obrazów `jacket-*` musi odpowiadać liczbie `.section` w `#fullpage` oraz
> długości tablicy `bgColors`. Aby dodać produkt: dodaj `image` (`#jacket-N`,
> `.jacket-img`), pusty `.section` i kolor w `bgColors`.

### Drobne smaczki UI (landing)
- **Pigułki rozmiarów** (36/38/40) jako przyciski `border-radius:50%` z trikiem
  kwadratu: `selector a:before{ content:""; display:block; padding-top:100% }` +
  `display:inline-flex`. Aktywny = białe tło, reszta `#0000004F`.
- **Nav pill** półprzezroczysty (`#0000004F`, `border-radius:200px`); hover linku → białe
  tło (CSS w widgetcie `html`, jak w GreenBird).
- Cena bieżąca + przekreślona (`text-decoration:line-through`) obok siebie.
- Stałe (fixed) ikony social i CTA „Get the look" pozycjonowane offsetami.

## Strona produktu WooCommerce (`type: product`)

Layout 50/50: **lewa kolumna sticky** (`.sticky-container-single { position:sticky;
top:0; height:100vh }`, `sticky_on: desktop`) z informacjami, **prawa** = długa,
przewijana galeria zdjęć (na desktopie `[product_gallery]` shortcode, na mobile natywne
`woocommerce-product-images`). Elementy lewej kolumny:
- `woocommerce-breadcrumb`, badge „featured" (dynamic tag `[product_featured]`,
  tło `#DB4103`), tytuł (`woocommerce-product-title-tag`), cena
  (`woocommerce-product-price-tag`), badge rabatu (`[product_discount]`, `#D93D4F`).
- **nested-tabs**: Material / Care / Warranty — treść z **ACF** przez dynamic tag
  `acf-text` (klucze `field_...:material/care/warranty`).
- `woocommerce-product-add-to-cart` mocno przerobiony CSS-em (patrz niżej).
- Sekcja „More Jerseys": `loop-grid` (skin product, `related_products`, szablon pętli
  `template_id:822`, quick-add ATC na hover).

**Custom CSS strony produktu** (1 wielki widget `html`) — kluczowe wzorce:
- **Sticky-thumbnail bar** galerii: `position:sticky; bottom:5%`, `backdrop-filter:blur(5px)`,
  miniatury 32×40, aktywna z ramką; własny styl scrollbara.
- **Pigułki wariantów** (`.variations ul li`): `border-radius:11px`, ramka szara,
  `:hover`/`.selected` ciemniejsza, `.disabled` wyszarzona `#F0F3EE` + `no-drop`.
- **Custom przycisk ATC** (`.atc-btn-wrapper` `#16975F`): tekst po lewej + cena po prawej,
  na hover tekst jedzie do środka (`left:50%`), cena znika (`opacity:0; translateX(100%)`);
  natywny submit Woo ukryty (`button[type=submit]{width:0;height:0;visibility:hidden}`).
- **Kropka stanu magazynu** (`.stock:before` zielona, `.low-stock:before` czerwona).
- Przerobiony off-canvas koszyk (`.elementor-menu-cart__*`): szerokość 456px, duże
  miniatury, własny checkout.
- Ukrycia: `woocommerce-variation-price`, `reset_variations`, symbol waluty, notices.

## Powtarzalne komponenty (kopiuj między projektami)

- **Flight-path slider** (fullPage.js: warstwy fixed + 4 stany + onLeave) — sygnatura.
- **Kwadratowa pigułka** (`a:before{padding-top:100%}`) — okrągłe przyciski rozmiarów.
- **Sticky pół-na-pół produkt** + przewijana galeria + sticky pasek miniatur z blur.
- **Custom ATC** z animacją tekstu/ceny i ukryciem natywnego submita Woo.
- **Badge'y** featured/discount przez dynamic tagi + kolorowe tło + radius 5px.
- **Nav pill** półprzezroczysty z hover-fill (wspólny z GreenBird).

## Import / pułapki

- Importuj `.json` przez *Szablony → Importuj*; stronę produktu przypisz jako szablon
  **Single Product** (warunki / Theme Builder).
- **Bez WooCommerce + ACF + fullPage.js + swatchy** strona produktu/landing nie zadziała
  poprawnie (dynamic tagi puste, slider się nie uruchomi).
- fullPage.js ładowany z CDN w widgetcie `html` — przy kopiowaniu slidera przenieś
  OBA widgety (CSS + JS) oraz zachowaj ID `#bg-container`, `#fullpage`, klasy
  `.jacket-img`/`.section` i ID `#jacket-N` (JS na nich polega).
- Media wskazują na `maroon-tapir-...hostingersite.com` — po imporcie podmień zdjęcia.
- To template komercyjny (sklep) — większość treści produktu pochodzi z WooCommerce/ACF,
  nie z Elementora; edycja oferty odbywa się w panelu produktu, nie w widgetach.
