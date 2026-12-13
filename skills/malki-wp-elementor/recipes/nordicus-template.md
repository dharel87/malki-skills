# Przepis: Nordicus (architektura — kinowy, scroll-parallax)

**Co to jest:** elegancki, ciemny szablon pracowni architektonicznej w stylu Nicolai
Palmkvist. Estetyka: pełnoekranowe, kinowe zdjęcia budynków, serifowy display
(Playfair Display) „Making the world more like your dreams", **parallax na scroll**
(Elementor Motion Effects), pionowe etykiety „SCROLL DOWN", sekcje-projekty full-bleed
z tytułem na zdjęciu, akcent limonkowy. Spokojny, „premium architecture".

**Podgląd na żywo:** https://template3.nicolaipalmkvist.com/
**Źródła** (w [`assets/nordicus-template/`](../assets/nordicus-template/)):
- `Nordicus Template-update.zip` — **pełny Elementor Kit** (tokeny, header/footer,
  strony, menu, custom font). Najpełniejszy import.
- Osobno: `1.Homepage-nordicus`, `2. Solutions`, `3. About`, `4. Contact`,
  `Header - Nordicus`, `Footer - Nordicus`.
- **Wymaga Elementor Pro** (3.33+); ikony Elegant/Themify/FontAwesome; custom font „Font".

## System marki

> Globalne tokeny w Kicie są częściowo ustawione (typografia), kolory raczej puste —
> realne wartości czytaj inline. Primary typografia globalna = Antic Didone 96px, ale
> strony w praktyce używają Playfair Display.

**Kolory:**
- Tło ciemne: `#191919` (footer/menu-pill), `#020101`/`#000` (paski), karty `#252525`.
- Tekst: biały `#FFFFFF`, przygaszony `#999999` (linki stopki, hover→biały).
- Akcent **limonka** `#DAF42F` + ciemna zieleń `#173330` — w przyciskach z kółkiem-ikoną
  (te same klasy `.btn-icon`/`.btn-icong` co w Agenzi — Nicolai reużywa snippet).
- Przyciski główne: białe tło + czarny tekst, pill `border-radius:30px`.

**Typografia:**
- `Playfair Display` — serifowy **display** (hero, tytuły sekcji/projektów). Sygnatura.
- `DM Sans` — body, nawigacja, stopka, etykiety (400/500, często `uppercase` +
  `letter-spacing`). Dominująca.
- `Antic Didone` (globalny primary 96px) i custom „Font" — pomocniczo.

## Struktura globalna

**Header** (`type: header`, `z_index:999`) — przezroczysty na hero. Desktop: logo SVG
(białe) • **nav-menu w ciemnym „pill"** `#191919` `border-radius:200px` (uppercase
DM Sans) • przycisk „Start a project" (biały pill, ikona strzałki). Osobny kontener
Mobile/Tablet (ciemne tło `#020101`, sticky, toggle nav-menu z białym przyciskiem +
dropdown `#191919`). Widget `html` dokłada hover menu (białe tło aktywnego itemu).
Ciekawostka: przycisk „Start a project" bywa obrócony o 90° (`_transform_rotateZ:90`)
jako pionowa zakładka z boku.

**Footer** (`type: footer`, `#191919`, `min-height:70vh`): logo + telefon + „Start
project" + social w kółkach; kolumny **Pages / Projects / Contact us** (linki `#999`
→ hover biały); na dole duży divider-tekst „NORDICUS ARCHITECTS" (rozstrzelony).

## Sygnaturowe efekty / wzorce

### 1. Scroll parallax (Elementor Motion Effects, bez JS)
Sekcje i tła używają **Motion Effects** (`motion_fx_*`, `background_motion_fx_translateY`)
— przy przewijaniu zdjęcia i bloki przesuwają się z różną prędkością (głębia/parallax).
To natywny mechanizm Elementora, nie skrypt. Pionowe etykiety **„SCROLL DOWN"** po bokach
hero (obrócony tekst/divider) wzmacniają wrażenie scroll-driven.

### 2. Sekcje-projekty full-bleed
Każdy projekt (np. „Boxing Edge House", „Concrete House") = sekcja z dużym zdjęciem
budynku, tytuł Playfair + opis na zdjęciu (gradient/overlay dla czytelności), CTA
„Explore solutions / More". Parallax tła na scroll.

### 3. Przycisk „strzałka wypełnia tło" (animowany, JS — strona Solutions)
Widget `html` z JS: dla `.btn1 a` mierzy szerokość przycisku i na hover **rozszerza
ikonę** (padding) tak, że kółko strzałki rozlewa się na całą szerokość przycisku
(efekt „fill”). Kopiuj cały skrypt z `2. Solutions - Nordicus.json`.

### 4. CTA z kółkiem-ikoną (`.btn-icon` / `.btn-icong`)
Ten sam wzorzec co Agenzi: `.btn-icon .elementor-button-icon{ background:#daf42f;
border-radius:100%; padding:7px }` (strzałka `#173330`); `.btn-icong` odwrotnie
(kółko `#173330`, strzałka limonkowa). CSS w widgetcie `html` na stronie Contact.

### 5. „Coin" logotypy + glass (reuse z Agenzi)
`.many-logo-wrap` (okrągłe `#1f3933`) + `.many-logo-outline` (gradientowa obwódka) —
ten sam snippet pasków zaufania/klientów.

### 6. Formularz kontaktu
`form` Pro na stronie Contact + hero zdjęciowy „Let's talk" (Playfair). Body
`overflow-x:hidden` (CSS) by parallax nie powodował poziomego scrolla.

## Podstrony

- **1. Homepage** — kinowy hero (zdjęcie mostu/miasta, „Making the world more like your
  dreams", SCROLL DOWN), sekcja „About us" (Playfair „Architecture should speak of its
  time…"), sekcje-projekty full-bleed z parallax, opinie, CTA. Dużo `button`/`heading`.
- **2. Solutions** — usługi/oferta: karuzela (`image-carousel`), listy, animowany przycisk
  „fill" (JS), ikony.
- **3. About** — zespół/wartości: nagłówki Playfair, dividery, statystyki, opinia.
- **4. Contact** — hero + formularz + dane kontaktowe (ikony).

## Powtarzalne komponenty (kopiuj między projektami)

- **Scroll parallax** przez Motion Effects (translateY na scroll) + etykiety „SCROLL DOWN".
- **Sekcja-projekt full-bleed** (zdjęcie + overlay + Playfair tytuł + CTA + parallax).
- **Animowany przycisk „fill"** (`.btn1` JS rozszerzający ikonę do szerokości przycisku).
- **CTA z kółkiem-ikoną** (`.btn-icon`/`.btn-icong`) i **coin logo** — wspólne z Agenzi.
- **Nav-menu w ciemnym pill** + hover-fill (wspólne z GreenBird/Fashion).
- **Stopka 70vh** z kolumnami linków `#999`→biały + divider-tekst marki.

## Import / pułapki

1. **Cały Kit:** Elementor → *Narzędzia → Importuj Kit/Website* → `Nordicus Template-update.zip`
   (header/footer/strony + custom font „Font"). ZIP ma duplikaty starszych header/footer —
   używaj wariantów „- Nordicus" (najnowsze).
2. **Pojedynczo:** importuj `.json`; **dograj custom font** „Font" osobno (Custom Fonts),
   inaczej część napisów poleci fallbackiem.
3. **Parallax** zależy od włączonych Motion Effects (Elementor Pro) — bez Pro efekt
   znika, layout zostaje. `overflow-x:hidden` na body zapobiega poziomemu scrollowi.
4. Animowany przycisk „fill" wymaga skryptu z widgetu `html` ORAZ klasy `.btn1` na
   przycisku — przenoś razem.
5. Media → `template3.nicolaipalmkvist.com/...` (Kit ściąga, pojedyncze JSON nie).
