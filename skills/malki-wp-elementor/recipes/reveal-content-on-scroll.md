# Przepis: Reveal Content On Scroll (sticky foto + clip-path reveal)

**Typ:** *snippet / sekcja* (folder „Part WEBSITE", nie cała strona) — gotowy efekt do
wstawienia w dowolną stronę Elementora. Podobny status jak [recipes/scroll-video-scrub.md].

**Co robi:** klasyczny układ **sticky kolumna ze zdjęciami + treść po lewej**. Podczas
przewijania kolejne zdjęcie „odsłania się" od dołu (`clip-path: inset(100%→0%)`)
zsynchronizowane ze scrollem (scrub), a **tło sekcji płynnie zmienia kolor** dla każdej
sekcji treści (granat → piaskowy → morski → brąz…). Idealne do „o nas / proces / cechy
produktu / portfolio" z dużymi zdjęciami.

**Podgląd na żywo:** https://lifeonablock.com/live-demo-1/
**Źródło:** [`assets/reveal-content-on-scroll/Reveal content.json`](../assets/reveal-content-on-scroll/Reveal%20content.json)
(`type: page`, „Reveal Section GSAP”; treść w natywnych widgetach + 1 widget `html`).
**Wymaga:** Elementor (Pro nieobowiązkowy dla samego efektu); GSAP 3.11 + ScrollTrigger (CDN).

## Jak to działa (mechanizm)

Struktura klas (ustaw w Elementorze):
- `.custom-gallery` — wrapper sekcji (to jego tło morphuje kolor).
- `.desktopContent` (lewa) → kilka `.desktopContentSection`, każda z nagłówkiem `.reveal`.
- `.desktopPhotos` (prawa, **sticky**) → `.desktopPhoto` (po jednym na sekcję, nałożone).

Widget `html` (GSAP):
1. **Tablica kolorów** `colors = ["#2E4D71","#856546","#05625C","#5A483E","#886648"]`
   (granat, tan, morski, brąz, piaskowy) — po jednym na sekcję.
2. `gsap.matchMedia()` — osobne gałęzie desktop (`min-width:0`) i mobile (`max-width:665`).
3. **Reveal zdjęć:** start `gsap.set(photos, { clipPath:'inset(100% 0% 0% 0%)' })` (ukryte
   od dołu); dla każdej sekcji timeline `.to(photo, { clipPath:'inset(0% 0% 0% 0%)',
   duration:1.5 })` podpięty pod `ScrollTrigger` nagłówka `.reveal`
   (`start:'top 120%'`, `end:'top 60%'`, **`scrub:true`**) — zdjęcie odsłania się w miarę scrolla.
4. **Morph tła:** dla każdej `.desktopContentSection` `ScrollTrigger.create({ start:'200
   bottom', end:'+=100%', onToggle })` → `gsap.to('.custom-gallery', { backgroundColor:
   colors[i+1] })`; przy skrajach wraca do `#2E4D71`.

## Jak odtworzyć / dostroić

- **Liczba sekcji:** dodaj parę `.desktopContentSection` (z `.reveal`) + `.desktopPhoto`
  i kolejny kolor w `colors[]` (liczby muszą się zgadzać).
- **Sticky:** kolumna `.desktopPhotos` musi mieć `position: sticky` (w Elementorze:
  *Advanced → Motion/Position* lub CSS) i wysokość ≈ 100vh, by zdjęcia trzymały się ekranu.
- **Tempo odsłaniania:** `scrub:true` wiąże z prędkością scrolla; zakres `start/end`
  nagłówka steruje kiedy reveal się zaczyna/kończy.
- **Kierunek odsłaniania:** zmień `inset(100% 0 0 0)` (od dołu) na inne krawędzie
  (np. `inset(0 0 0 100%)` od prawej).

## Powiązania / wzorce

- Krewniak innych „scroll-driven" przepisów Nicolaia (Watermelon scrub, Nordicus parallax,
  Cloud9 Lenis). Tu mechanizm = **clip-path reveal + sticky stack + morph tła** na GSAP
  ScrollTrigger — bardzo uniwersalny do sekcji „proces/cechy".
- Wspólny ze stylem: morph koloru tła per sekcja (jak Fashion/Juice, ale bez fullPage.js).

## Pułapki

- Klasy CSS (`.custom-gallery`, `.desktopContentSection`, `.desktopPhoto`, `.reveal`,
  `.desktopPhotos`) **muszą się zgadzać** ze skryptem — przy wstawianiu przenoś widget
  `html` razem z sekcją i zachowaj nazwy klas.
- `.desktopPhotos` bez `sticky` = efekt nie zadziała (zdjęcia przewiną się normalnie).
- Liczba zdjęć / sekcji / kolorów musi być spójna (skrypt iteruje `:not(:first-child)`).
- GSAP z CDN — wymaga internetu; wersje 3.11 jak w pliku.
