# Przepis: Oak Wood Studios (luksusowy katalog – ciemny, „card system")

**Co to jest:** elegancka, ciemna strona-portfolio/katalog producenta skóry/mebli
w stylu Nicolai Palmkvist. Estetyka: czarne tło, kremowy tekst (parchment),
serifowa display typografia uppercase, wszystko w zaokrąglonych „kartach" 16px z
hairline-ramkami, mikrointerakcje na hover, animacja liter „blur reveal", slideshow
Ken Burns w hero, pełnoekranowe menu off-canvas. Bardzo „premium / gallery".

**Podgląd na żywo:** https://darkslateblue-partridge-873090.hostingersite.com/
**Źródła** (w [`assets/oak-studio/`](../assets/oak-studio/)):
- `OAK WOOD STUDIO.zip` — **pełny Elementor Kit** (site-settings, custom-fonts,
  header/footer, wszystkie strony). Najpełniejszy import.
- Osobne `.json`: `1.Homepage`, `2. Subpage` (Texture/katalog), `3.Subpage` (About),
  `4.Subpage` (Order/Contact form), `Header`, `Footer`.
- **Wymaga Elementor Pro** (3.33+): off-canvas, nested-carousel, form, theme-site-logo,
  dynamic tags. Custom font **Satoshi** (variable TTF) ładowany przez Kit.

## System marki (REALNY — inline; globalne tokeny w Kicie to defaulty!)

> ⚠️ `site-settings.json` ma domyślne kolory Elementora (#6EC1E4, Roboto) — IGNORUJ.
> Prawdziwy styl jest inline w widgetach. Używaj wartości poniżej.

**Kolory:**
- Tło: `#000000`, panele: `#111111`, przyciski: `#1E1E1E`
- Tekst główny (kremowy/parchment): `#EFE7D2`
- Tekst przygaszony: `#F5F2EAB3`, `#EFE7D2B3`, `#EFE7D27D`
- Hairline ramki kart: `#EFE7D22E` (≈18% alpha), dzielniki `#EFE7D259`
- Overlaye zdjęć: gradient do `#000000` (kąty ~219–323°, stop ~65%)

**Typografia (3 kroje):**
- `Forum` — display serif, **UPPERCASE, waga 400**. Hero (do 112px), tytuły sekcji,
  etykiety kart. To sygnatura stylu.
- `Satoshi` — body (waga 300, `line-height ~1.6`, `letter-spacing 1px`). Custom font
  (variable TTF z Kitu).
- `Plus Jakarta Sans` — drobne etykiety, nawigacja, pola formularza, stopka „Made in
  Elementor".

**Layout / „card system":**
- Globalny gap **16px**, `border-radius: 16px` na wszystkim, kontenery z paddingiem 16px
  (full-bleed). Hero sekcje `min-height: 100vh`.
- Karty = kontener z `border: 1px #EFE7D22E` + `radius 16px` + padding 32–40px.

## Struktura globalna

**Header** (`type: header`) = **dwa elementy**:
1. **Off-canvas** (pełnoekranowe menu, Pro): `prevent_scroll`, fadeIn, tło = zdjęcie +
   gradient. Wielkie linki `Forum` 64px z efektem **go-up-on-hover** (patrz niżej).
   Przycisk zamknięcia = dwa `divider` obrócone ±45° (X), na hover prostują się.
2. **Pływający pasek nav** (`position: fixed`, wyśrodkowany, `radius 12px`, `#000`):
   logo (`theme-site-logo`) + linki Texture/About/Contact + **hamburger** zbudowany
   z 3 dividerów; otwiera off-canvas przez dynamic tag `off-canvas`. Hamburger animuje
   się na hover (środkowe kreski `translateY`).

**Footer** (`type: footer`): praktycznie **pusty** (ukryty kontener). „Stopka" w tym
projekcie to ostatnia karta wbudowana w każdą stronę (formularz / „Made in Elementor").

## Sygnaturowe efekty (wzorce wielokrotnego użytku)

### 1. Blur Reveal (animacja liter) — NAJWAŻNIEJSZY
Tekst pojawia się litera po literze: z rozmycia + przesunięcia + obrotu 3D. Mechanizm
= 2 widgety `html` (Style + JS) w osobnym kontenerze „Blur Reveal Code Container" +
klasa `blur-reveal` na nagłówku (`_css_classes: "blur-reveal"`).
- **CSS** (`:root`): tweakable `--blur-amount:8px`, `--translate-y-amount:20px`,
  `--rotate-x-amount:40deg`, czasy 0.6–0.8s, ease `cubic-bezier(0.175,0.885,0.32,1.275)`.
  `.blur-reveal .word{ opacity:0; filter:blur(); transform:translateY() rotateX();
  transform-origin:bottom }` → `.is-visible{ opacity:1; filter:blur(0); transform:0 }`.
- **JS**: `IntersectionObserver` (threshold 0.5) owija każdą literę w `<span class="word">`
  (zachowując `<br>` i tagi) i dodaje `.is-visible` ze staggerem `STAGGER_DELAY = 30ms`.
- Gotowy kod skopiuj 1:1 z `1.Homepage Oak Studio.json` (kontener „Blur Reveal Code
  Container"). Wystarczy raz na stronę; działa na wszystkie `.blur-reveal`.

### 2. Bento grid linków (homepage) z mikrointerakcjami
3 karty-linki (Texture / About / Contact), każda `html_tag: a`, tło-zdjęcie z overlay,
`animation: fadeIn` ze staggerem (`animation_delay` 150/300...). Na hover (custom_css
na karcie, składnia zagnieżdżona `selector:hover{ .klasa{...} }`):
- `.scale-on-hover` → `scale:1.05` (powiększenie zdjęcia, `transition .5s`).
- `.go-up-on-hover` → `margin-top:-36px` — etykieta tekstu **wyjeżdża w górę**
  (dwie identyczne kopie nagłówka jedna nad drugą + `overflow:hidden` = efekt „roletki").
- `.go-left-when-hover` → `margin-right:-50px` — ikona strzałki wsuwa się.
- `background_motion_fx_mouseTrack_effect: yes` — parallax tła za kursorem.
- Wewnętrzne tło ma też `_transform_scale_effect_hover` (zoom) z długim `transition 3400`.

### 3. Hero Ken Burns slideshow (homepage)
Kontener `background_background: slideshow`, `background_slideshow_gallery` (kilka webp),
`background_slideshow_ken_burns: yes`, `background_play_on_mobile: yes`, overlay gradient
do `#000`. Nad nim H1 `Forum` 112px z klasą `blur-reveal`. (Jest też zapasowy
`background_video_link` YouTube — w praktyce użyto slideshow.)

### 4. Off-canvas „roletka" linków + hamburger/X z dividerów
go-up-on-hover na wielkich linkach menu (jak w bento). Hamburger i X budowane z widgetu
`divider` + transformy rotate/translate — bez ikon fontowych.

## Podstrony

- **1. Homepage** — Ken Burns hero (H1 „OAK WOOD STUDIOS") + bento 3 karty-linki.
- **2. Texture (katalog)** — siatka próbek skóry: zakładki nazw (BROWN/TAN/VINTAGE jako
  nagłówki), lista produktów (nazwa + cena + opis + miniatura `image` + `divider`),
  duża karta-zdjęcie po lewej z napisem „TEXTURE" (blur-reveal). Dużo `heading`+`divider`.
- **3. About** — hero „ABOUT" (lewa karta 50%) + „WHO ARE WE?" (Satoshi) + `nested-carousel`
  zdjęć + grid 3 kafli cech (`rating` 5★ + tytuł + podtytuł) + „Our Story" (dividery po
  bokach tytułu) + pasek „Made in Elementor".
- **4. Order/Contact** — hero „PLACE YOUR ORDER" + karta z formularzem (`form`, Pro):
  Name/Email/Phone/Country/textarea „what Texture you want?", przycisk `#1E1E1E`,
  pola transparentne z ramką `#EFE7D22E`. + „Made in Elementor".

## Powtarzalne komponenty (kopiuj między projektami)

- **Karta:** kontener `border:1px #EFE7D22E` + `radius:16px` + padding 32–40px + gap 16.
- **Tytuł sekcji z bocznymi dividerami:** `divider — heading(Forum) — divider`.
- **Kafel cechy:** `rating`(5★ `#EFE7D2`) + `Forum` tytuł + `Satoshi` podtytuł, wyśrodkowane.
- **Badge „Made in Elementor":** 3 nagłówki `Plus Jakarta Sans` 12px: „Template ◇ Made in
  Elementor" w karcie wyśrodkowanej.
- **Blur reveal, bento hover, off-canvas, Ken Burns** — patrz „Sygnaturowe efekty".

## Import

1. **Cały Kit:** Elementor → *Narzędzia → Importuj Kit/Website* → `OAK WOOD STUDIO.zip`
   (wciągnie też font Satoshi i przypisze header/footer warunkami).
2. **Pojedynczo:** importuj `.json` przez *Szablony → Importuj*; header/footer ustaw
   warunkami ręcznie; **dograj font Satoshi** (Custom Fonts) — inaczej body poleci fallbackiem.

## Pułapki

- Bez **Elementor Pro** off-canvas/form/nested-carousel/dynamic-tags nie zaimportują się.
- Globalne tokeny ≠ wygląd (patrz „System marki").
- **Blur-reveal** wymaga klasy `blur-reveal` na widgetach ORAZ pary widgetów `html`
  (Style+JS) gdziekolwiek na stronie. Kopiując nagłówek z tym efektem, przenieś też
  kontener z kodem.
- Mikrointerakcje hover zależą od klas `scale-on-hover` / `go-up-on-hover` /
  `go-left-when-hover` i zagnieżdżonego `selector:hover{ .klasa{} }` w polu *Custom CSS*
  karty — to działa tylko w Elementorze (CSS nesting). Przenoś klasy + CSS razem.
- Efekt „roletki" na linkach wymaga **dwóch identycznych kopii** nagłówka w kontenerze
  z `overflow:hidden`.
