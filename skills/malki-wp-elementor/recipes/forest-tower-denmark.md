# Przepis: Forest Tower Denmark (demo — image-expand + clip-path reveal)

**Typ:** *snippet / demo* (folder „Part WEBSITE"). Łączy **dwa znane już efekty** Nicolaia
w jednej leśnej (brązowej) odsłonie. Wartość tego wpisu: dostarcza **czysty, samodzielny
snippet image-expand** i potwierdza, że „sticky-circle" = „IMAGE EXPAND ON SCROLL".

**Źródła** (w [`assets/forest-tower-denmark/`](../assets/forest-tower-denmark/)):
- `Image-expand-section.json` — **czysta, gotowa sekcja** (`type: container`) z efektem
  *image-expand on scroll* (sticky-circle). Najlepsza baza do reużycia tego efektu.
- `Forest tower denmark.json` — pełniejsza strona (`type: page`) używająca **obu** efektów:
  image-expand **oraz** clip-path reveal ze sticky-stackiem (brązowa paleta).
- Wideo tutorial (89 MB, nie kopiowane): `IMAGE EXPAND ON SCROLL - GSAP Elementor
  Scrolltrigger.mp4` (w folderze źródłowym).
- **Wymaga:** Elementor + jQuery + GSAP 3.8/3.11 + ScrollTrigger (CDN). Fonty demo: Karla + El Messiri.

## Efekt 1 — Image-expand / sticky-circle (`Image-expand-section.json`)
Identyczny mechanizm jak w [recipes/wave-wood.md] (komponent z [components.md](../components.md) §8):
- `.stickey_circle_wrap` (wysoki trigger) + `.circle` (zdjęcie). GSAP ScrollTrigger `scrub:1`,
  `start:'top top'`, `end:'bottom bottom'`.
- `fromTo(.circle, { width:'40em', height:'30em', borderRadius:'20em' }, { width:'100%',
  height:'90vh', borderRadius:'0px' })` — owalny kadr **rozrasta się do pełnego zdjęcia**
  (mobile: `10em→100%`). W parze `.reveal` (nagłówek).
> Używaj `Image-expand-section.json` jako kanonicznego źródła tego efektu (czystszy niż
> wyciąganie z Wave Wood — to gotowy `container` do wklejenia).

## Efekt 2 — Clip-path reveal + sticky stack + morph tła (`Forest tower denmark.json`)
Identyczny jak [recipes/reveal-content-on-scroll.md], tu z **leśną paletą**:
- `.gallery` (wrapper, tło morphuje) + `.desktopContent` (sekcje `.desktopContentSection`
  z `.reveal`) + `.desktopPhotos` **sticky** → `.desktopPhoto` (`clip-path: inset(100%→0%)`).
- Kolory per sekcja: `["#5A483D","#403735","#704D38","#403735","#2C231E"]`, skraj `#422617`
  (brązy lasu). `gsap.matchMedia('(min-width:666px)')` desktop / mobile.
- Uwaga: tu wrapper to `.gallery` (w Reveal Content było `.custom-gallery`) — przy
  kopiowaniu pilnuj zgodności nazwy klasy ze skryptem.

## Jak użyć
- Chcesz tylko „zdjęcie rozwija się z koła": importuj **`Image-expand-section.json`**,
  podmień zdjęcie w `.circle`, dostrój `width/height/borderRadius` w skrypcie.
- Chcesz pełną sekcję „proces/atrakcje" z przewijanymi zdjęciami i zmianą tła: importuj
  `Forest tower denmark.json` i edytuj treść `.desktopContentSection` + kolory `colors[]`.

## Pułapki
- Oba efekty zależą od klas (`.stickey_circle_wrap`/`.circle`/`.reveal`,
  `.gallery`/`.desktopPhoto`/`.desktopPhotos`/`.desktopContentSection`) — przenoś widgety
  `html` razem z sekcją; nazwy muszą się zgadzać (tu `.gallery`, nie `.custom-gallery`).
- `.desktopPhotos` musi mieć `position: sticky`; liczba zdjęć = liczba sekcji = długość `colors[]`.
- GSAP/jQuery z CDN — wymagają internetu.

> **Pokrewieństwo:** to praktyczne zestawienie dwóch komponentów scroll-driven Nicolaia —
> patrz [components.md](../components.md) §8, [recipes/wave-wood.md] (image-expand) i
> [recipes/reveal-content-on-scroll.md] (clip-path reveal). Nic nowego silnikowo; cenne
> jako **czyste źródło image-expand** i przykład łączenia efektów na jednej stronie.
