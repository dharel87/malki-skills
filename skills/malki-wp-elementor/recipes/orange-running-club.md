# Przepis: Orange Running Club (klub biegowy — energetyczny, pomarańcz + las)

**Co to jest:** energiczny, „lifestyle/community" szablon klubu biegowego w stylu
Nicolai Palmkvist. Estetyka: ciemne, leśne/górskie zdjęcia, mocny pomarańcz `#FF4D00`
jako akcent, leśna zieleń `#2F4B3A`, dużo ruchu (marquee, parallax, liczniki). To
**bliźniak GreenBird** — ta sama „DNA" komponentów (fonty Bai Jamjuree + DM Sans, marquee,
formularze `flowspace`, nav-pill), ale temat biegowy i pomarańczowa paleta.

**Podgląd na żywo:** https://lemonchiffon-salamander-721079.hostingersite.com/
**Źródła** (w [`assets/orange-running-club/`](../assets/orange-running-club/)):
- `Orange Running Club.zip` — **pełny Elementor Kit** (tokeny, header/footer/popup,
  wszystkie strony). Najpełniejszy import.
- Osobno: `Homepage`, `Trails`, `Pricing`, `About us`, `Contact`, `Header`, `Footer`,
  `Mobile Menu Pop-up`.
- **Wymaga Elementor Pro** (form, popup, nav-menu, carousel) + **Happy Addons** (`ha_*`).

## System marki

> Globalne tokeny: typografia = domyślne (Roboto — IGNORUJ), ale **kolory w Kicie
> SĄ ustawione** (Orange/Green/Blue/Brown). Realny styl i tak czytaj inline.

**Kolory (custom_colors):**
- **Pomarańcz** `#FF4D00` — główny akcent (CTA, hover menu, podświetlenia słów,
  przyciski formularza, ikony list).
- **Leśna zieleń** `#2F4B3A`, niebieski `#4C6A78`, brąz `#B88A52` (kafle/akcenty).
- Tła: czarne `#000000`/`#191919`; jasne sekcje gradient `#EEF1F6→#FFFFFF`; tekst biały
  / `#0E0F11` na jasnym, przygaszony `#999999`.

**Typografia:**
- `Bai Jamjuree` — display/nagłówki i menu (500/600). Sygnatura (jak GreenBird/Watermelon).
- `DM Sans` — body, przyciski, formularze, marquee (300/400/500). Dominująca.
- `Cabin` / `Plus Jakarta Sans` / `Poppins` — pomocniczo (popup, logo, komunikaty).

## Struktura globalna

**Header** (`type: header`, `#000`, `z_index:100`): logo • **nav-menu w ciemnym „pill"**
`#191919` `border-radius:200px` (Bai Jamjuree) • telefon (outline button) + CTA „Talk
with us" (pomarańcz). Hover linku → tło `#FF4D00` (CSS w widgetcie `html`). Osobny pasek
mobile + ikona hamburgera → popup Mobile Menu (id 3485). Wzorzec headera ~identyczny jak
GreenBird (różni się kolorem akcentu).

**Mobile Menu Pop-up** (`type: popup`, `slideInDown`): biały panel, linki Cabin, lista
z pomarańczowymi strzałkami, przycisk „Reach out" (czarne tło, pomarańczowy tekst,
klasa `.btn-icon`).

**Footer** (`type: footer`) — w Kicie/pliku `Footer`.

## Sygnaturowe efekty / wzorce

### 1. Hero z wideo + slideshow + Ken Burns + fixed parallax
Sekcja hero: `background_video_link` (YouTube, przycięty `start/end`) LUB
`background_slideshow_gallery` z `ken_burns: yes`, `background_attachment: fixed`
(parallax), overlay gradient do `#000`. Nagłówek Bai Jamjuree z pomarańczowym
„eyebrow", glass-button (`backdrop-filter: blur`) + outline-button. Strzałka „scroll"
(SVG obrócony 90°, `slideInDown`, hover „sink”) na dole.

### 2. Marquee pasków (czysty CSS — wspólny snippet Nicolaia)
Widget `html` z `.scroll-container/.scroll-content` + `@keyframes scroll{ to{
translateX(-1600px)}}`, `35s linear infinite`, pauza na hover, treść zduplikowana,
separatory „✦". Dodatkowo na Trails: **swiper marquee logotypów** (`.client-logos` +
`.logobg-wrapper` maska gradientowa krawędzi) i **marquee opinii** (`.flowspace-
testimonial .swiper-wrapper{ animation: scroll 30s linear infinite }` + wariant reverse)
— ten sam kod co GreenBird.

### 3. „Trail device" — warstwowe ramki ze statystykami
Sekcja „Discover our Trails": zdjęcie szlaku w **nałożonych, przesuniętych ramkach**
(pomarańczowa + zielona za spodem) tworzących efekt urządzenia/ekranu, na nim statystyki
biegu (DISTANCE / HEART RATE / PACE / TEMP) + narysowana trasa (SVG) z pomarańczowym
punktem. Budowane kontenerami z `border` w kolorach marki + offset/`margin` + overlay.

### 4. Liczniki + opinie + toggle
`counter` (4 szt. — statystyki klubu), `testimonial-carousel` / `testimonial` (opinie),
`toggle` (FAQ/akordeon). Karty „arrow-btn" (ikona-link) jak w innych szablonach.

### 5. Formularz `flowspace`/kontakt
`form` Pro: pola z **dolną kreską zamiast ramki** (`field_border_width: bottom 1px`,
transparentne tło), przycisk pomarańcz `#FF4D00` `border-radius:60px`, `hover: grow`.
Sekcja na jasnym gradiencie `#EEF1F6→#FFF`. Hero Contact: `background_attachment: fixed`
+ Ken Burns + wideo, dwa CTA (glass „Become a member" + outline „Explore our trails”).

## Podstrony

- **Homepage** — hero (las, „Come for the Run / Stay for the People”), marquee benefitów,
  „Discover our Trails" (device frames), liczniki, opinie (carousel), toggle, CTA.
- **Trails** — szlaki: galerie/carousel, listy `highlights`, logo-marquee, opinie, mini-form.
- **Pricing** — plany członkostwa (kafle cen, toggle, CTA).
- **About us** — historia/wartości klubu, liczniki, opinie.
- **Contact** — hero zdjęciowy + formularz `flowspace` + dwa CTA.

## Powtarzalne komponenty (kopiuj między projektami)

- **Czysty CSS marquee** (`.scroll-content` translateX) + **swiper logo/opinii** z maską
  (`.logobg-wrapper`, `.flowspace-testimonial`) — wspólne z GreenBird/Agenzi.
- **Nav-pill** ciemny + hover-fill (tu `#FF4D00`) — wspólny z GreenBird/Nordicus/Fashion.
- **Hero wideo/slideshow + Ken Burns + fixed parallax** + glass/outline CTA.
- **Warstwowe ramki „device"** ze statystykami (offsetowane kontenery w kolorach marki).
- **Formularz z dolną kreską** + pomarańczowy pill-button (`hover: grow`).
- **Mobile menu popup** (Happy Addons, slideInDown) — wspólny z Agenzi.

## Import / pułapki

1. **Cały Kit:** Elementor → *Narzędzia → Importuj Kit/Website* → `Orange Running Club.zip`.
2. **Pojedynczo:** importuj `.json`; popup mobilny podłącz pod dynamic tag `popup` w
   headerze (hamburger id 3485), inaczej menu mobilne nie otworzy.
3. **Bez Elementor Pro + Happy Addons** część widgetów (form/popup/`ha_*`) się nie wczyta.
4. Globalna typografia w Kicie to Roboto (default) — realne fonty (Bai Jamjuree/DM Sans)
   są inline; kolory natomiast w Kicie są prawdziwe (Orange/Green/Blue/Brown).
5. Hero wideo wskazuje na YouTube (przycięte `start/end`) — można podmienić na własne.
6. Media → `lemonchiffon-salamander-721079.hostingersite.com/...` (Kit ściąga; JSON nie).

> **Pokrewieństwo:** to wariant kolorystyczno-tematyczny [recipes/greenbird-agency.md] —
> jeśli budujesz coś „community/aktywne", wyjdź od tego przepisu i zmień paletę na
> pomarańczową; komponenty (marquee, formularze, header) są wspólne.
