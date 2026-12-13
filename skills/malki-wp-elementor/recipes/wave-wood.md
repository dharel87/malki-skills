# Przepis: Wave Wood (meble z surowego drewna — ciepły, organiczny)

**Co to jest:** ciepły, naturalny szablon marki mebli rzeźbiarskich z surowego drewna
w stylu Nicolai Palmkvist. Estetyka: kremowo-piaskowe tła, bogate brązy drewna, duże
zdjęcia wnętrz, miękka typografia (Cabin), sygnaturowy efekt **„rozwijającego się koła"**
(okrągły element rośnie do pełnego zdjęcia przy scrollu). Spokojny, „artisan/premium".

**Podgląd na żywo:** https://ivory-viper-747903.hostingersite.com/
**Źródła** (w [`assets/wave-wood/`](../assets/wave-wood/)):
- `Wave Wood Template.zip` — **pełny Elementor Kit** (author: Nicolai Palmkvist, Elementor
  3.32). Najpełniejszy import.
- Osobno: `1. Homepage`, `2. Products`, `3. About-us`, `4. Contact`, `Header`, `Footer`.
- **Wymaga Elementor Pro** (nested-carousel/accordion, form); jQuery + GSAP 3.8 +
  ScrollTrigger (CDN).

## System marki

> Kolory w Kicie ustawione (Grey + dwa brązy); typografia globalna pusta — realny font
> czytaj inline (Cabin).

**Kolory:**
- Tła jasne: `#F8F8F8` (grey) + kremowe/piaskowe; tekst ciemny.
- Brązy drewna: `#702D1D` (rdzawy) i `#3D1E14` (ciemny espresso) — akcenty/CTA.
- (Reużyty snippet CTA niesie też pomarańcz `#EF5A33` z Agenzi — patrz pułapki.)

**Typografia:**
- `Cabin` — dominująca (nagłówki + body, jak w Agenzi). Sygnatura tego szablonu.
- `Figtree`, `DM Sans` — pomocniczo (UI/nav).

## Struktura globalna

**Header** (`type: header`): logo + **nav-menu w „pill"** + CTA; widget `html` z CSS
hovera. **Footer** (`type: footer`): logo, kolumny linków, social, CTA.

## Sygnaturowy efekt: „rozwijające się koło" (sticky circle reveal)

Klasy `.stickey_circle_wrap` (wysoki trigger) + `.circle` (element-zdjęcie). Widget `html`
(jQuery + GSAP ScrollTrigger):
- `scrollTrigger: { trigger: .stickey_circle_wrap, start:'top top', end:'bottom bottom',
  scrub:1 }`.
- `tl.fromTo(.circle, { width:'40em', height:'30em', borderRadius:'20em' }, { width:'100%',
  height:'90vh', borderRadius:'0px' })` — okrągły/owalny kadr **rozrasta się do pełnej
  szerokości** (i traci zaokrąglenie) w miarę przewijania. Osobne wartości dla
  mobile (`matchMedia max-width:768`: 10em→100%/90vh). Efekt „okno otwiera się z koła".
- W parze często `.reveal` (nagłówek odsłaniany na scroll).

## Reużyte komponenty Nicolaia (potwierdzenie biblioteki)

- **Animowany przycisk „fill"** (`.btn1` + JS rozszerzający ikonę do szerokości przycisku)
  — **ten sam co [recipes/nordicus-template.md]** (strona Solutions).
- **CTA z kółkiem-ikoną** (`.btn-icon`/`.btn-icong`) — **ten sam co Agenzi/Nordicus**
  (uwaga: snippet wnosi pomarańcz `#EF5A33` — nadpisz na brąz drewna jeśli ma pasować).
- **Czysty CSS marquee** (`.scroll-content`, Products) — wspólny z GreenBird/Agenzi/Orange/Milano.
- **Formularz `reachout-form`** — ten sam co Agenzi (Contact).
- `nested-carousel` / `nested-accordion` (FAQ, galerie) jak w Oak/Agenzi.

## Podstrony

- **Homepage** — hero „Raw Wood. Human Touch." z **licznikami statystyk** (133 godziny /
  53 projekty) + carousel + okrągły przycisk „Explore"; sekcja „Furniture, Rooted in
  Nature" z 3 kartami-zdjęciami (Our chairs / Dine Table / Low table, „Explore" na hover);
  **sticky-circle reveal**; marquee; opinie; FAQ accordion.
- **Products** — katalog mebli (carousels, listy, marquee).
- **About us** — historia/rzemiosło, accordion, sticky-circle reveal.
- **Contact** — formularz `reachout-form` + CTA.

## Powtarzalne komponenty (kopiuj między projektami)

- **Sticky-circle reveal** (`.circle` fromTo width/borderRadius na scrub) — nowy, mocny
  efekt „zdjęcie wyłania się z koła”.
- **Animowany `.btn1` fill**, **CTA `.btn-icon`/`.btn-icong`**, **marquee**, **`reachout-form`**
  — wspólne z Agenzi/Nordicus (biblioteka Nicolaia).
- **Karty-zdjęcia z etykietą i „Explore" na hover** + **liczniki statystyk** w hero.

## Import / pułapki

1. **Cały Kit:** Elementor → *Narzędzia → Importuj Kit/Website* → `Wave Wood Template.zip`.
2. **Pojedynczo:** importuj `.json`; header/footer przypisz warunkami.
3. **Sticky-circle** wymaga klas `.stickey_circle_wrap`/`.circle` ORAZ widgetu `html`
   (jQuery+GSAP) — przenoś razem; trigger musi być wysoki (scrub po całej sekcji).
4. **Reużyte snippety CTA niosą kolory z Agenzi** (`#EF5A33` pomarańcz) — jeśli budujesz
   w palecie drewna, nadpisz na `#702D1D`/`#3D1E14`, inaczej wskoczy pomarańcz.
5. Media → `ivory-viper-747903.hostingersite.com/...` (Kit ściąga; pojedyncze JSON nie).

> **Pokrewieństwo:** dzieli bibliotekę komponentów z [recipes/agenzi-template.md] i
> [recipes/nordicus-template.md] (btn1, btn-icon, reachout-form, marquee). Wave Wood =
> ta sama „warstwa komponentów", ciepła/drewniana paleta + autorski sticky-circle reveal.
