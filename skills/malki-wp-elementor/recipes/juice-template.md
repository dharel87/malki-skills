# Przepis: Juice Template (Suja) — pełnoekranowy slider smaków

**Co to jest:** jednoekranowy, bardzo wizualny landing napoju/soku w stylu Nicolai
Palmkvist. Pełnoekranowy **slider smaków** (JUICY / BERRY / ZEST / Pure): butelka na
środku, gigantyczne słowo w tle (font Anton), a **tło-gradient zmienia kolor per smak**
(zielony → różowy → pomarańcz → fiolet). Sekcja „skaluje się" przy wejściu. Po lewej
„Pure Taste" + opis, po prawej etykieta smaku + pigułki pojemności (500/300/100 ml).

**Podgląd na żywo:** https://nicolaipalmkvist.com/juice-project-live-demo/
**Źródła** (w [`assets/juice-template/`](../assets/juice-template/)) — **dwie wersje**:
- `Juice-Template-.json` — **V1 (zalecana, hybryda Elementor + kod):** treść w natywnych
  widgetach Elementora (image/heading/button/icon-list) + jeden widget `html` z silnikiem
  fullPage.js + GSAP. Edytowalna w WP.
- `Juice-template-V2.json` — **V2 (czysto kodowa):** 3 widgety `html` = kompletny ręczny
  build (vanilla HTML/CSS + GSAP CustomEase), rozsuwane pionowe panele z hover-animacją.
  Bardziej „eksperyment kodowy", trudniejsza w edycji dla klienta.
- **Wymaga Elementor Pro**; biblioteki z CDN: fullPage.js 3.1.2, GSAP 3.11+ (V1) /
  GSAP 3.13 + CustomEase (V2). Brak ZIP/Kit — to pojedyncze strony.

## System marki

**Gradienty per smak** (tablica w JS — sygnatura):
- Green/„JUICY": `radial-gradient(at center center, #31D677 30%, #259B57 72%)`
- Berry/„BERRY": `#FF4F78 → #D92A54`
- Zest/„ZEST": `#FFA94D → #FF7E3D`
- Pure/„Pure": `#A259FF → #6A0DAD`

**Typografia:**
- `Anton` — **gigantyczny** display H1 (słowa JUICY/BERRY…, do 35rem / 150px), uppercase.
  Sygnatura wizualna.
- `Fjalla One` — bazowy UI font.
- `DM Sans` — body/akapity.

Tekst biały, butelka = PNG na środku (na wierzchu wielkiego słowa), „eyebrow"
Cucumber/Flavour po prawej, pigułki pojemności (`500/300/100 ml`) jako okrągłe znaczniki.

## V1 — silnik (zalecany): fullPage.js + GSAP scale + morph gradientu

Cały kod w widgetcie `html` (`Juice-Template-.json`). Mechanizm:

1. **Struktura:** `#main-wrapper` (tło + radialny „spotlight" przez `::after`) zawiera
   `#img-container` z `.section` (po jednej na smak, butelka+wielkie słowo). Warstwa UI
   (`.text-container`, `position: fixed`, `z-index:9999`, `pointer-events:none` poza
   linkami/przyciskami) trzyma teksty „Pure Taste", przyciski i pigułki ponad sliderem.
2. **fullPage.js** (`new fullpage('#img-container', { scrollingSpeed:1000, autoScrolling,
   scrollHorizontally:true, navigation:false })`) — przewijanie między smakami.
3. **GSAP scale:** wszystkie sekcje startują `scale(0.5)`; `afterLoad` powiększa aktywną
   do `1`; `onLeave` — kurczy wychodzącą do `0.5` i rośnie wchodzącą (`power2.out`).
4. **Morph gradientu:** w `onLeave` `gsap.to('#main-wrapper', { backgroundImage:
   gradients[destination.index], duration:0.5 })` — tło płynnie zmienia kolor na smak.
5. **Spotlight:** `#main-wrapper::after` to radialny biały rozbłysk (responsywne warianty
   w `@media`), dający „studyjne" światło za butelką.

> To krewniak [recipes/fashion-template.md] (fullPage.js + zmiana tła per sekcja), ale
> tu zamiast „latających" produktów mamy **scale-in sekcji + morph radialnego gradientu**.

## V2 — wersja czysto kodowa (alternatywa)

3 widgety `html`: (1) wielki `<style>` (reset, fonty, `.container/.parent-container/
.section`, animacja `@keyframes elasticY`), (2) `<head>` z importem Google Fonts
(Fjalla One, Anton) + markup paneli (`.section[data-index]` z numerem `01..`, `primary-img`,
`section-inner` z nazwą+smakiem, przycisk „View more"), (3) GSAP 3.13 + CustomEase + JS
obsługujący **rozsuwane pionowe panele** (hover `mouseenter/mouseleave`, `elasticY 0.8s`,
flagi `isAnimating`/`isexpanded`). Efekt: kolumny smaków rozsuwają się na hover.

## Powtarzalne komponenty (kopiuj między projektami)

- **fullPage.js + morph tła per sekcja** (wspólny z Fashion) — tu z radialnym gradientem
  i `gsap` scale-in zamiast lotu produktów.
- **Warstwa UI `fixed` + `pointer-events` trick** — teksty/CTA stoją nieruchomo nad
  przewijanym sliderem (wzorzec też z Fashion `.fixed-ui-layer`).
- **Radialny „spotlight" `::after`** za produktem (studyjne światło).
- **Gigantyczny Anton H1 za produktem** + pigułki pojemności.
- **Rozsuwane panele na hover** (V2, GSAP CustomEase `elasticY`).

## Import / pułapki

- Importuj `.json` przez *Szablony → Importuj*. **Wybierz wersję:** V1 jeśli klient ma
  edytować treść w Elementorze (zalecane); V2 jeśli zależy na ręcznej, kodowej kontroli.
- fullPage.js/GSAP ładowane z CDN w widgecie `html` — przy kopiowaniu przenoś cały widget
  i zachowaj ID `#main-wrapper`, `#img-container` oraz klasy `.section`/`.text-container`
  (JS na nich polega). Liczba `.section` musi zgadzać się z długością tablicy `gradients`.
- Aby dodać smak: dodaj `.section` (butelka+słowo), wpis tekstowy w `.text-container`
  i kolor w `gradients[]`.
- Media wskazują na `test.nicolaipalmkvist.com/...` — po imporcie podmień PNG butelek.
- fullPage.js w darmowej wersji bywa z watermarkiem — Nicolai używa CDN 3.1.2 (jak w
  innych projektach ukrywa `.fp-watermark`).
