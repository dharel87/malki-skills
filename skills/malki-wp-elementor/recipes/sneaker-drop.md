# Przepis: Sneaker Drop Page — slider produktu (silnik Juice) + selektor wariantu

**Typ:** *snippet / strona produktu* (Inne/). **Ten sam silnik co [recipes/juice-template.md]**
(V1): fullPage.js + GSAP — sekcje-produkty **skalują się** przy przewijaniu, a **tło-radialny
gradient morphuje kolor** per sekcja; warstwa UI `fixed` z trikiem `pointer-events`. Tu
wariant „sneaker drop" (Nike-style) z **selektorem koloru i rozmiaru** (okrągłe pigułki).

**Podgląd na żywo:** https://test.nicolaipalmkvist.com/sneaker-template/
**Źródła** (w [`assets/sneaker-drop/`](../assets/sneaker-drop/)):
- `Sneaker Drop Page fullpage.json` — pełna strona (slider 4 kolorów butów).
- `Sneaker Drop Page hero section.json` — sama sekcja hero (ten sam markup).
- **Wymaga:** Elementor Pro; CDN **fullPage.js 3.1.2** + **GSAP 3.11**. Fonty: **Anton**
  (hero „FIND YOUR GREATNESS"), DM Sans (UI). Akcent lime `#BEE200`.

## Silnik (identyczny jak Juice — szczegóły tam)
`#main-wrapper` (tło z radialnym `::after` spotlight) → `#img-container` z `.section`
(po jednej na kolor buta, każda = obraz produktu) + warstwa `.text-container` (`fixed`).
JS: `gsap.set('.section',{scale:.5})`; fullPage `afterLoad`/`onLeave` skaluje aktywną do
1, kurczy wychodzącą, a `#main-wrapper.backgroundImage` zmienia na `gradients[index]`:
```js
gradients = [ "...#1EC6CC→#0094B3" /*turkus*/, "...#FFA94D→#FF7E3D" /*orange*/,
              "...#FF4F78→#D92A54" /*red*/, "...#31D677→#259B57" /*green*/ ];
```
→ pełna mechanika i reuse: [recipes/juice-template.md] / [components.md](../components.md) §9.

## Co dochodzi: selektor koloru + rozmiaru (round pills)
- **Kolory:** okrągłe przyciski (`border-radius:50%` + trik kwadratu `a:before{ padding-top:
  100% }`) wypełnione kolorem wariantu (`#00E6CC`/`#FC6600`/`#F7003A`) z białą ramką —
  wybór koloru buta (powinien odpowiadać sekcji slidera).
- **Rozmiary:** te same okrągłe pigułki (43/45/46), przezroczyste + biała ramka, aktywna pełna.
- **Header/footer-bar:** logo + nav + „Place order" (pill, hover lime `#BEE200`), na dole
  social + „Choose your size" divider + cena + „Buy Now". Dwukolumnowy hero „Find Your
  Greatness" (Anton) / „Choose Your Color".

## Pułapki / uwagi
- To **klon silnika Juice** — większość uwag stamtąd: przenoś parę widgetów `html` (CSS+JS),
  zachowaj `#main-wrapper`/`#img-container`/`.section`/`.text-container`; liczba `.section`
  = długość `gradients[]`.
- Selektor koloru jest **wizualny** (linki) — żeby realnie zmieniał slajd, podłącz pod
  `fullpage.moveTo()` (jak nav w [recipes/full-page-snap-scroll.md]) lub zostaw jako dekorację.
- Osobne obrazy desktop/mobile (`hide_*`) w każdej sekcji — edytuj oba.
- W CSS `::after` jest niedomknięty `radial-gradient(...#0094B3 72%` (brak `)`) — popraw przy reużyciu.
- Media z `test.nicolaipalmkvist.com` — podmień.

> **Relacja:** silnikowo = Juice Template (fullPage + scale + morph radialnego gradientu).
> Ten = wariant produktowy z **wyborem koloru/rozmiaru**. Rodzina fullPage: §9 components.md.
