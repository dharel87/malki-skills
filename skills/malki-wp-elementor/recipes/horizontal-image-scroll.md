# Przepis: Horizontal Image Scroll (rzędy przesuwane na scroll — bez kodu)

**Typ:** *snippet / efekt* — **bez wtyczki i bez kodu** (czyste Elementor Motion Effects).
Rzędy zdjęć (filmowe kadry) **przesuwają się poziomo w trakcie przewijania strony**,
sąsiednie rzędy w przeciwnych kierunkach → efekt „parallaksowej taśmy". Sam Nicolai pisze
w sekcji: „possible with Elementor free and without a plugin or code".

**Źródło:** [`assets/horizontal-image-scroll/Elementor-horizontal-images-scroll.json`](../assets/horizontal-image-scroll/Elementor-horizontal-images-scroll.json)
(`type: page`; nagłówek + 3 rzędy `image-carousel`). Brak `html`/JS.
**Wymaga:** sam **Elementor (free)** — efekt to natywne *Motion Effects → Scrolling →
Horizontal Scroll (translateX)* na widgecie `image-carousel`.

## System marki (przykładowy)
- Fiolet `#8D5CE1` (akcent/CTA), zielony hover `#00B077`; tła `#F8F9FA`/biel, tekst
  `#808187`. Fonty: **Bebas Neue** (gigantyczny display 88px), Manrope (UI/nav), Figtree (body).

## Jak działa (mechanizm — bez kodu)
Każdy rząd = widget **`image-carousel`** (5 slajdów widocznych, bez strzałek/kropek,
`navigation:none`) z włączonymi **Motion Effects**:
```
motion_fx_motion_fx_scrolling: yes
motion_fx_translateX_effect: yes
motion_fx_translateX_speed: 2.5
```
- **Przeciwne kierunki:** rząd środkowy ma `direction: rtl` + `motion_fx_translateX_direction:
  negative` → jedzie w drugą stronę niż rzędy 1 i 3. Daje „mijające się taśmy".
- **Full-bleed:** `_margin: -90px` lewo/prawo (wyjście poza kontener) + sekcja
  `stretch_section`, by kadry wychodziły poza ekran.
- Slajdy: `image_border_radius:5`, `image_spacing_custom:15`. To **scroll-driven** (ruch
  zależny od pozycji scrolla), nie auto-animacja jak marquee.

## Jak użyć / dostroić
- Wstaw 2–4 widgety `image-carousel` jeden pod drugim, w każdym ustaw *Motion Effects →
  Scrolling → Horizontal Scroll* (translateX), `Speed ~2.5`; co drugi rząd ustaw kierunek
  `negative` (+ `direction: rtl`) dla mijania.
- **Tempo/dystans:** `motion_fx_translateX_speed` (większy = szybszy przesuw na scroll).
- Marginesy `-90` i `stretch_section` dają efekt „pełnej szerokości" — dostrój do layoutu.

## Powiązania
- Rodzina scroll-driven [components.md](../components.md) §8: tu **translateX na scroll
  przez natywne Motion FX** (bez JS) — odróżnić od:
  - **marquee** (§3) = auto, nieskończone, CSS `animation` (niezależne od scrolla),
  - **parallax Nordicus** (§8) = `translateY` na scroll (Motion FX) — to samo narzędzie, inna oś.
- Najłatwiejszy „wow" bez bibliotek — idealny gdy klient nie chce wtyczek/kodu.

## Pułapki
- To **Motion Effects** (Elementor) — ruch dzieje się tylko podczas przewijania (gdy sekcja
  jest w viewport), nie zapętla się jak marquee. Jeśli chcesz ciągłego ruchu bez scrolla →
  użyj marquee (§3) lub vertical-looping (CSS animation).
- Negatywne marginesy `-90` mogą powodować poziomy scroll na mobile — sprawdź `overflow-x`.
- Obrazy są w bibliotece (statyczne) — podmień; zachowaj `slides_to_show` i spacing.
- W pliku są atrybuty wtyczek (PremiumAddons `pa_*`/tooltip, `display_condition_*`) — legacy,
  nieistotne dla efektu; można wyczyścić.
