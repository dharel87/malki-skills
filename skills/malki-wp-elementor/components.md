# Biblioteka komponentów Nicolaia (wspólne wzorce)

Nicolai Palmkvist reużywa **stałą warstwę komponentów** między projektami. Ten plik to
ich jedno źródło prawdy — przy budowie/odtwarzaniu strony **wyjdź stąd**, a po szczegóły
i kontekst sięgaj do konkretnego przepisu w `recipes/`. Każdy komponent: co to, gdzie
występuje, klasy/kod, jak reużyć, pułapki.

> Zasada ogólna: **logika/animacje w widgetach `html`** (CDN: jQuery/GSAP/Lenis/fullPage),
> styl scoped przez `selector` w *Custom CSS*, treść w natywnych widgetach (edytowalność).
> Klasy CSS i `_element_id` MUSZĄ zgadzać się ze skryptami — kopiując sekcję, przenoś też
> jej widget `html`.

---

## 1. CTA z kółkiem-ikoną — `.btn-icon` / `.btn-icong`
**Gdzie:** Agenzi, Nordicus, Wave Wood (+ mobilne menu).
**Co:** przycisk Elementora, którego ikona (chevron/strzałka) dostaje okrągłe tło.
```css
.btn-icon  .elementor-button-icon{ background:#EF5A33; padding:7px; border-radius:100%; }
.btn-icon  svg.e-fas-chevron-right{ fill:#fff !important; }
.btn-icong .elementor-button-icon{ background:#173330; padding:7px; border-radius:100%; }
.btn-icong svg.e-fas-chevron-right{ fill:#DAF42F !important; }   /* wariant odwrotny */
```
**Reuse:** dodaj klasę `btn-icon`/`btn-icong` na przycisku + wklej CSS do widgetu `html`.
**Pułapka:** snippet niesie kolory Agenzi (`#EF5A33`/`#173330`/`#DAF42F`) — **nadpisz na
paletę projektu** (np. Wave Wood = brąz `#702D1D`), inaczej wskoczy obcy akcent.

## 2. Animowane przyciski (czysty CSS) — `.btn1` / `.btn2` / `.btn3`
**Kanoniczne źródło:** `assets/cool-buttons/Cool-buttons-elementor.json` → [recipes/cool-buttons.md].
**Gdzie w realu:** `.btn1` (icon-fill) — Nordicus (Solutions), Wave Wood, Agenzi.
- **`.btn1` „icon fill"** — ikona w okrągłym slocie rozlewa się na całą szerokość na hover
  (`padding-left:100px; margin-left:-100px`) + keyframes `in`/`out`. *(Uwaga: w Nordicus/
  Wave Wood bywa wspierany skryptem mierzącym szerokość; czysta wersja CSS jest w cool-buttons.)*
- **`.btn2` „dot → fill"** — kropka `::before` rozrasta się do 300px wypełniając tło limonką.
- **`.btn3` „running text"** — pływający napis `::before/::after` (`@keyframes slide`),
  na hover zwija się (`scale:1 0`) i wjeżdża właściwy tekst.
**Reuse:** klasa `btn1/2/3` na przycisku + blok `custom_css` z cool-buttons. Podmień
kolory/treść na paletę projektu.

## 3. Marquee (czysty CSS) — `.scroll-container/.scroll-content/.item`
**Gdzie:** GreenBird, Agenzi, Orange Running Club, Milano, Wave Wood (Products).
**Co:** poziomy, nieskończony pasek tekstu/benefitów; treść **zduplikowana** dla płynnej
pętli; pauza na hover.
```css
.scroll-content{ display:inline-block; animation:scroll 35s linear infinite; }
.scroll-content:hover{ animation-play-state:paused; }
@keyframes scroll{ 0%{transform:translateX(0)} 100%{transform:translateX(-1600px)} }
```
**Reuse:** wklej blok HTML+CSS do widgetu `html`; dostosuj `translateX` do długości treści.
**Wariant pionowy** (ściana plakatów/zdjęć): kolumna `overflow:hidden` + `mask-image:
linear-gradient(transparent,black 20%,black 80%,transparent)` + `#column{ animation:
…translateY(0→-N%) }`, treść zduplikowana, różne prędkości + jedna `reverse`. Źródło:
[recipes/vertical-looping-hero.md].
**Wariant swiper** (logo/opinie): `.client-logos`/`.flowspace-testimonial .swiper-wrapper{
animation:scroll Ns linear infinite [reverse] }` + maska krawędzi `.logobg-wrapper{
mask-image:linear-gradient(to right, transparent, #000 12.5%, #000 87.5%, transparent) }`
(GreenBird, Orange).

## 4. Nav-menu w ciemnym „pill" + hover-fill
**Gdzie:** GreenBird, Fashion, Nordicus, Orange, Milano, Wave Wood, Header Watermelon-rodzina.
**Co:** `nav-menu` w kontenerze `#191919` (lub `#0000004F`) `border-radius:200px`; aktywny/
hover item dostaje wypełnione tło.
```css
nav.elementor-nav-menu--main ul li a:hover,
nav.elementor-nav-menu--main ul li a.elementor-item.elementor-item-active{
  background:#FFFFFF; border-radius:100px;   /* kolor akcentu projektu, np. #FF4D00 Orange */
}
```
**Reuse:** nav-menu + `_background_color:#191919` + `_border_radius:200`; CSS do widgetu `html`.

## 4b. Header: hide-on-scroll-then-reveal + glassmorphizm
**Gdzie:** Northbound (`#menuhopin` + `#glassm`).
- **Hide → reveal:** header `position:fixed` startuje schowany `transform:translateY(-110px)`;
  JS dodaje `.headershow` (→ `translateY(0)`) gdy `scrollY > 575` (pasek „wskakuje" po hero).
- **Glass:** `#glassm{ background:rgba(255,255,255,.01); backdrop-filter:blur(25px) }` +
  link hover `letter-spacing:5px; font-weight:800`. (Krewny `#glassm` z Roadtrip.)
Źródło: [recipes/northbound-agency.md]. **Wariant split (dwie wyspy):** osobne
`#menuhopin` (nav) + `#menuhopin-right` (CTA), niezależne `headershow`/`headershow-right` —
[recipes/saas-nav-menu.md].
**Glass na kartach/pigułkach** (nie tylko header): `backdrop-filter: blur(16–25px) saturate(100–200%)`
+ `background: rgba(255,255,255,.1)` + `border:1px rgba(255,255,255,.125)` — frosted karta
produktu i okrągłe pigułki (`a:before{padding-top:100%}` + szkło). Działa **tylko nad
wideo/obrazem** (półprzezroczyste tło). Źródło: [recipes/juiceleon-hero.md].

## 4c. Rotujący okrągły badge tekstowy („let's talk")
**Gdzie:** Northbound (footer/contact). Widget Elementor **`text-path`** (tekst po okręgu,
np. „Contact ✦ let's talk ✦") + `custom_css: selector svg{ animation: rotate 8s linear
infinite }` (+ `@keyframes rotate{to{transform:rotate(360deg)}}`). Sticky w rogu, hover `grow`.

## 5. „Coin" logotypy klientów + glass-button
**Gdzie:** Agenzi, Nordicus.
```css
.many-logo-wrap{ background:#1f3933; border-radius:50%; width:3.5em; height:3.5em;
  display:flex; justify-content:center; align-items:center; }
.many-logo-outline{ background-image:linear-gradient(#fff3,#fff0); border-radius:50%;
  padding:1px; background-clip:padding-box; }      /* gradientowa obwódka */
```
Glass-button: tło `#FFFFFF0D` → hover `#FFFFFF26`, opcjonalnie `backdrop-filter:blur`.

## 6. Formularz „reachout-form"
**Gdzie:** Agenzi, Wave Wood. **Co:** `form` Pro z klasą `reachout-form`; pola z miękkim
cieniem (`box-shadow:0 1px 2px #1733301a`), radio/checkbox układane w 2 kolumny przez CSS
na `.elementor-col-100{ width:50% }` (na <600px 100%). Przycisk w kolorze akcentu.
**Wariant „dolna kreska"** (Orange): `field_border_width: bottom 1px`, tło transparentne.

## 7. Mobile menu / mega-menu w popupie
**Gdzie:** Agenzi (mega-menu Usług + mobile), Orange, GreenBird, Oak (off-canvas).
**Co:** ikona hamburgera → **dynamic tag `popup`** (id) otwiera popup (`fadeInDown`/
`slideInDown`, `prevent_scroll`). Mega-menu = biały panel pod sticky-headerem z listą usług
(numery 01–04 + okrągłe ramkowane strzałki `.arrow-green-btn`). Oak: pełnoekranowy
**off-canvas** z wielkimi linkami + hamburger/X budowany z widgetów `divider` (transformy ±45°).

## 8. Efekty scroll-driven (rodzina)
Wszystkie na GSAP ScrollTrigger (lub natywnych Motion Effects). Wybór wg potrzeby:

| Efekt | Mechanizm | Przepis |
|---|---|---|
| **Scroll-scrub video** | sticky `video` + wysoka sekcja-trigger steruje `currentTime` (scrub) | scroll-video-scrub |
| **Blur-reveal liter** | IntersectionObserver owija litery w `.word`, stagger 30ms, blur+translateY+rotateX | oak-studio |
| **Scroll text-reveal** | `background-clip:text` + ScrollTrigger zmienia stop gradientu (tekst „zapala się") | greenbird-agency |
| **Clip-path reveal + sticky stack** | `.desktopPhoto` `clip-path:inset(100%→0%)` scrub + morph tła per sekcja (wrapper `.custom-gallery` lub `.gallery`) | reveal-content-on-scroll, forest-tower-denmark |
| **Sticky-circle / image-expand** | `.circle` `fromTo` width/borderRadius (koło → pełne zdjęcie). Czyste źródło: `assets/forest-tower-denmark/Image-expand-section.json` | wave-wood, forest-tower-denmark |
| **Parallax** | natywne Elementor Motion Effects `translateY` na scroll + „SCROLL DOWN" | nordicus-template |
| **Horizontal image scroll** | rzędy `image-carousel` + Motion FX `translateX` na scroll, sąsiednie rzędy przeciwne kierunki (bez kodu/wtyczki) | horizontal-image-scroll |
| **Rotate on scroll (tarcza obrazów)** | N `.slide` obrazów obracanych wokół dalekiej osi `transformOrigin:"0% 2300px"`; scroll obraca całość → „obrót produktu" | nike-shoe-rotate |
| **Blur-in char reveal** | JS rozbija nagłówek na `<span>` per znak; GSAP `fromTo` blur(8px)+translateX→0, stagger, ScrollTrigger scrub | northbound-agency |
| **Horizontal scroll panels** | `.sticky-section` pinned + `.scroll-container`/`.panel` przewijane poziomo na scroll (GSAP) | northbound-agency |
| **Lenis smooth scroll scaffold** | `new Lenis()` + spięcie z `ScrollTrigger.update` + `gsap.ticker` | cloud9-roadtrip |
| **Ken Burns + fixed parallax** | `background_slideshow_ken_burns` + `background_attachment:fixed` | orange, oak |

## 9. „Flying / morph" slidery (fullPage.js)
**Gdzie:** Fashion (latające produkty), Juice (slider smaków).
**Co:** warstwy `fixed` + `#fullpage` z pustymi `.section` napędzającymi scroll; `onLeave`
przeklasowuje obrazy (Fashion: `state-main/preview/past/future`) i/lub morphuje tło
(Juice: `gradients[index]` + GSAP `scale` sekcji). Warstwa UI `fixed` + `pointer-events`
trick (teksty/CTA stoją nad sliderem). Liczba sekcji = długość tablicy stanów/kolorów.
**Reuse:** skopiuj parę widgetów `html` (CSS+JS) z fashion lub juice; zachowaj
`#main-wrapper`/`#fullpage`/`.section`/ID obrazów.
**Wariant snap + morph koloru** (najprostszy): sekcje pełnoekranowe snapują (fullPage),
`onLeave` animuje tekst (out↑/in↓) i przebarwia UI z atrybutów `data-bg`/`data-text-color`
sekcji. Źródło: [recipes/snap-scroll.md]. **Wariant produkcyjny** (obrazowe hero + CSS Ken
Burns per sekcja + nakładające „Bottom" sekcje + nav `moveTo`): [recipes/full-page-snap-scroll.md].

## 10. Silnik sklepu WooCommerce
**Gdzie:** Milano (pełny katalog), Fashion (1 produkt). **Niemal identyczny kod.**
- **loop-item** (karta): tło = `woocommerce-product-image-tag`, **swap na hover** na drugie
  zdjęcie z ACF `hover_image` (`opacity 0→1`), badge featured/discount (dynamic tagi,
  `#D93D4F`), **quick-add** ukryty→widoczny na hover (`.loop-item-new:hover .quick-add-atc`).
- **Shop archive:** sticky pasek kategorii (`[wc_product_categories]`) + `loop-grid`.
- **Single Product:** sticky 50/50 (`.sticky-container-single`), galeria + **sticky pasek
  miniatur** (`.thumbnail-bar`, backdrop-blur), **custom ATC** (`.atc-btn-wrapper`: tekst+cena,
  na hover tekst do środka/cena znika; natywny submit ukryty), **pigułki wariantów**
  (`.variations ul li`), taby Material/Care/Warranty z **ACF**, related `loop-grid`.
- **Side-cart** stylizowany (456px, duże miniatury), kropka stanu magazynu (`.stock:before`
  zielona / `.low-stock` czerwona).
**Reuse:** zacznij od Milano (pełny) albo Fashion (1 produkt). Wymaga WooCommerce + ACF +
swatche wariantów + Dynamic.ooo.

## 11. Mikrointerakcje kart (hover)
**Gdzie:** Oak (bento), Wave Wood, Milano.
- `.scale-on-hover` → `scale:1.05`; `.go-up-on-hover` → etykieta wyjeżdża w górę (efekt
  „roletki": **dwie kopie** tekstu + `overflow:hidden`); `.go-left-when-hover` → strzałka
  wsuwa się. Składnia zagnieżdżona w *Custom CSS* karty: `selector:hover{ .klasa{...} }`.
- Kwadratowa pigułka (okrągłe przyciski rozmiarów): `a:before{ content:""; display:block;
  padding-top:100% }` + `display:inline-flex` (Fashion).
- **Wave / coverflow na hover** (czysty CSS): rząd `.img` w `perspective`; `:hover` wypycha
  `translateZ`, łańcuch `+ *` odchyla sąsiadów `rotateY` + grayscale (fala). Źródło:
  [recipes/cybertruck-wave.md]. Bez JS; fala rozchodzi się „w prawo" (general sibling).

---

## 12. Nested-tabs jako galeria mediów
**Gdzie:** [recipes/nested-tabs-video.md] (przełącznik wideo), Milano/Fashion (taby ACF
Material/Care/Warranty). Widget **Elementor Pro `nested-tabs`** użyty jako:
- **Icon switcher wideo:** taby bez tytułu, `tab_icon` + `tab_icon_active` (para SVG),
  `tabs_direction: block-end`, każdy panel = `video` (autoplay/loop/mute, `aspect_ratio:11`).
- **Taby treści z ACF:** panele z dynamic-tag `acf-text` (specyfikacja produktu).
Natywne, bez kodu.

## Demo-chrome stron-przykładów Nicolaia
Powtarzalny szkielet na single-effect demo (bento, horizontal-image-scroll, nested-tabs):
fioletowy pasek `#8D5CE1` z tekstem na górze + **biała sticky karta-nav** (`border-radius:10`,
miękki cień) z logo / linkami / „Contact us" (fiolet) + „Sign in" (outline). Fonty Manrope.
Czysto dekoracyjny — przy realnej stronie podmień na właściwy header.

## Fonty (powtarzające się zestawy)
- **Bai Jamjuree + DM Sans** — Watermelon, GreenBird, Orange, Cloud9 (display + body).
- **Cabin** (+DM Sans) — Agenzi, Wave Wood.
- **Prata** (Agenzi), **Playfair Display** (Nordicus), **Forum + Satoshi** (Oak) — serif display.
- **Anton** — gigantyczne word-hero (Juice, Cloud9).
- **DM Sans + Inter/Inter Tight** — sklepy (Milano, Fashion single product).

## Pełny obraz: formaty importu
- **Pojedynczy szablon** `.json` (`type`: page/header/footer/popup/product/loop-item/
  product-archive) — *Szablony → Importuj* / Theme Builder.
- **Elementor Kit** `.zip` (manifest + site-settings + templates + content) — *Narzędzia →
  Importuj Kit/Website*. ⚠️ globalne tokeny bywają domyślne (Roboto) — realny styl inline
  (wyjątki z prawdziwymi tokenami: Agenzi; kolory: Orange, Wave Wood).
- **Backup `.wpress`** (All-in-One WP Migration) — pełne przywrócenie witryny (Milano),
  NIE import Elementora.
