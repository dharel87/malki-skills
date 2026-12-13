# Przepis: Full Page Snap On Scroll — wariant „image hero" (Ken Burns + nav moveTo)

**Typ:** *snippet / silnik* (Inne/). **Rozbudowana wersja** [recipes/snap-scroll.md] — ten
sam silnik fullPage.js + GSAP `onLeave`, ale z **obrazowymi sekcjami-hero**, **CSS Ken Burns
na każdej sekcji**, nakładającymi się sekcjami „Bottom" (treść) i **nawigacją skaczącą do
sekcji** (`fullpage.moveTo`). To wersja „bez suwaka wtyczki" (ręczna, GSAP) — kosmiczny motyw
„SCROLL TRIGGER / Into the Unknown".

**Materiały:** `assets/full-page-snap-scroll/Full Page Snap On Scroll.json` (`type: page`).
Wideo tutorial: `…/Inne/Full Page Snap On Scroll …(bez suwaka wtyczki).mp4` (nie kopiowane).
**Wymaga:** Elementor; CDN **fullPage.js 3.1.2** (+CSS) + **GSAP 3.11** + ScrollTrigger.
Fonty: **Open Sans** (H1 90–95px, 800–900), DM Sans (nav/body). Paleta kosmiczna (róż/czerwień `#A31621`, `#FFF5EE`).

## Co dochodzi względem podstawowego snap-scroll
Mechanizm bazowy (snap pełnoekranowy, tekst out↑/in↓, morph koloru z `data-bg`/
`data-text-color`, dynamiczne słowo w logo „Into The …", rosnąca linia `(index+1)*150`) —
opisany w [recipes/snap-scroll.md] / [components.md](../components.md) §9. Tu **dodatkowo**:

1. **Sekcje-hero ze zdjęciem** zamiast jednolitych kolorów: `background_image` + `background_
   size:cover`; każda `.section` ma własny **CSS Ken Burns**:
   ```css
   #section4{ transform-origin:center; animation:kenBurns 15s ease-in-out infinite alternate; }
   @keyframes kenBurns{ 0%{transform:scale(1)} 100%{transform:scale(1.05)} }   /* per sekcja inna skala */
   ```
   Też na pojedynczych elementach (np. `#moon` skala 1→1.2 + rotacja).
2. **Pary „Hero N" + „Bottom-N"**: pełnoekranowa sekcja-hero (snap) + nakładająca się sekcja
   treści wsuwana **ujemnym `margin-top`** (np. `-414`/`-659`px) z `animation: fadeInUp` —
   daje „warstwowe" wejście treści nad zdjęciem.
3. **Nav → moveTo:** linki `#link1..4` (id) → `fullpageInstance.moveTo(index)`:
   ```js
   document.getElementById('link1').addEventListener('click', ()=> fullpageInstance.moveTo(1));
   function scrollToSection(i){ fullpageInstance.moveTo(i); }
   ```
4. `background_attachment: fixed` na części sekcji (parallax tła), `sticky_parent`, page
   `force_stop: always`.

## Jak użyć / dostroić
- Dla każdej sekcji-hero: `_element_id` (np. `section2`), klasa `.section`, atrybuty
  `data-bg` + `data-text-color`, `background_image`, oraz blok Ken Burns w *Custom CSS*
  (zmień `#idsekcji` i skalę/czas).
- Dodaj słowo do tablicy `words[]` (dynamic word w logo) — indeksowane `destination.index`.
- Linki nav: nadaj `_element_id` `link1..N`; skrypt podłącza je do `moveTo`.
- „Bottom" sekcje: ujemny `margin-top` dopasuj do wysokości hero (to ręczna kompozycja).

## Pułapki
- To **rozbudowana wersja** snap-scroll — większość uwag stamtąd obowiązuje (zgodność klas/
  ID/`data-*` ze skryptem, liczba sekcji ↔ `words[]`, fullPage 3.1.2 z CDN, watermark).
- **Ujemne marginesy** sekcji „Bottom" są ręcznie dostrojone do konkretnych zdjęć/wysokości —
  przy zmianie treści/grafiki trzeba je przeliczyć (łatwo o rozjazd na innych ekranach).
- Ken Burns per sekcja = osobny blok CSS z unikalnym `#id` — przy duplikowaniu zmień id,
  inaczej animacje się nadpiszą.
- `force_stop: always` + `sticky_parent` — zachowaj przy imporcie (sterują pinowaniem fullPage).

> **Relacja:** silnikowo = [recipes/snap-scroll.md] (minimalny SNAP 1–4 na kolorach). Ten
> przepis to **produkcyjny wariant z obrazami + Ken Burns + nav moveTo** (motyw „SCROLL TRIGGER").
> Wybór: snap-scroll = szybki szkielet; ten = pełny, kinowy landing snap.
