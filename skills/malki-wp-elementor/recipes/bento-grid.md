# Przepis: Bento Grid (mozaika kart — czysty layout Elementora)

**Typ:** *snippet / wzorzec layoutowy* (folder „Part WEBSITE"). Sekcja w stylu **bento**:
mozaika kart o różnych rozmiarach (zdjęcia, tekst, statystyki, „How does it work", „Explore
our video") na zaokrąglonych kafelkach. **Zero JS / zero CSS Grid** — zbudowane na
**kontenerach flex Elementora** z procentowymi szerokościami i zawijaniem. Najłatwiejszy do
edycji w WP z całej kolekcji (czysta treść w natywnych widgetach).

**Podgląd na żywo:** https://lifeonablock.com/bento-grid/
**Źródło:** [`assets/bento-grid/Bento Grid Template.json`](../assets/bento-grid/Bento%20Grid%20Template.json)
(`type: page`; same kontenery + widgety, brak `html`/skryptów).
**Wymaga:** sam Elementor (Pro niekonieczny dla layoutu; `rating`/`icon-list` to natywne widgety).

## System marki (przykładowy)
- Marka: **ciemna zieleń `#1C3F3A`** (kafle akcentowe + nagłówek), jasne tło `#F8F9FA`,
  szary kafel `#E1E2E5`, **limonkowy akcent** (tekst „Unlock your potential", pill „+12k”).
- Ciemne overlaye na zdjęciach: `#0000009C` / `#0000004A` (czytelność tekstu na foto).
- Fonty: `Figtree` (dominujący — nagłówki + body), `Rubik`, `Manrope`, `Inter` pomocniczo.

## Jak zbudowany jest bento (mechanika layoutu)
**Bez CSS Grid** — rzędy kontenerów `flex-direction:row` z `flex_gap: 20px`, a karty to
zagnieżdżone kontenery z procentową `width` (sumują się ~100% w rzędzie, reszta zawija):
- **Rząd hero:** `60% / 37%` (nagłówek + kolumna oceny/statystyk z `rating` 4.5/5 i pill „+12k").
- **Rząd kart 1:** `~28% / 33% / 44%` — różne szerokości = efekt mozaiki.
- **Rząd kart 2 (galeria):** kafle `60/30/28`, `30/30`, `48/50`… (zawijają się w mozaikę).
- Każda karta: `border-radius: 20px` (kafelek), własne `background_color` lub zdjęcie +
  overlay, padding, `min-height` 300–400px. Mieszanka kart: tekstowa (zielona), lista
  zalet (`icon-list` z checkami), zdjęciowa z etykietą w rogu, „video" (ciemny kafel).
**Sedno:** asymetria szerokości % + jednolity `radius 20` + `gap 20` + 2–3 kolory tła =
charakterystyczny rytm bento.

## Jak użyć / dostroić
- Importuj `.json`; edytuj treść w natywnych widgetach (nagłówki, listy, oceny, zdjęcia).
- **Rozmiary kafli:** zmieniaj `width %` kontenerów-kart w rzędzie (pilnuj sumy + gap).
- **Paleta:** podmień `#1C3F3A`/limonka/`#F8F9FA` na markę; overlaye `#0000009C` zostaw dla
  czytelności tekstu na zdjęciach.
- **Responsywność:** Elementor zawija flex na tablet/mobile — ustaw `width:100%` kafli na
  mobile (lub `flex-wrap`), by mozaika składała się w kolumnę.

## Pułapki
- To **layout flex z % szerokości**, nie CSS Grid — przy dodawaniu karty przelicz szerokości
  w rzędzie (np. 3 karty = ~32% + gap). Nie ma `grid-template`.
- Tekst na zdjęciach wymaga overlayu (`#0000009C`) — bez niego nieczytelny.
- Treść jest w natywnych widgetach (plus dla edytowalności) — to wzorzec **struktury**, nie
  efekt; łącz z efektami z innych przepisów (np. hover kart §11, marquee) jeśli trzeba „życia".

> **Powiązania:** bento pojawia się też w [recipes/greenbird-agency.md] („What we offer")
> i [recipes/oak-studio.md] (bento z hover-mikrointerakcjami). Tu masz **czysty, neutralny
> szkielet bento** do reużycia. Mikrointerakcje kart: [components.md](../components.md) §11.
