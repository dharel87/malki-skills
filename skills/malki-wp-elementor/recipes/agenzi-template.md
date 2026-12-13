# Przepis: Agenzi (agencja digital — ciemna zieleń + pomarańcz)

**Co to jest:** dopracowany, wielopodstronowy szablon agencji marketingowo-digital
w stylu Nicolai Palmkvist. Estetyka: głęboka zieleń butelkowa (`#173330`) jako baza,
pomarańczowy akcent (`#EF5A33`) na CTA i ikonach, limonka (`#DAF42F`) jako drugi akcent
na ciemnym tle, serifowy display (Prata) + czysty grotesk (Cabin). Sticky „pill" header,
**mega-menu Usług w popupie**, marquee usług, hero z polem wyszukiwania, animacja Lottie
„Open for work", karusele opinii.

**Podgląd na żywo:** https://template1.nicolaipalmkvist.com/
**Źródła** (w [`assets/agenzi-template/`](../assets/agenzi-template/)):
- `Agenzi Template.zip` — **pełny Elementor Kit** (globalne tokeny, header/footer,
  popupy, wszystkie strony, menu). Najpełniejszy import.
- Osobno: `1. Agenzi Homepage`, `2.Subpages` (usługa/About), `3.Projects`,
  `4.Contact`, `Header-Agenzi`, `Header-Submenu-Agenzi` (mega-menu), `Mobile Submenu`,
  `Footer - Agenzi`.
- **Wymaga Elementor Pro** (3.33+) + **Happy Addons** (wszędzie `ha_*`; tooltips, grid
  z-index), widget **Lottie**, popupy (mega-menu), form, ikony Linearicons/Huge/Hugeicons.

## System marki (TU globalne tokeny SĄ prawdziwe — wyjątek!)

> W przeciwieństwie do GreenBird/Oak, Kit Agenzi ma realny system w `site-settings.json`.
> Można polegać na globalnych kolorach/typografii.

**Kolory (globalne):**
- Primary/Secondary/Text = `#173330` (głęboka zieleń butelkowa — baza, tło, tekst).
- Akcent **pomarańcz** `#EF5A33` (CTA, ikony, hover linków, tło przycisku formularza).
- **Limonka** `#DAF42F` (drugi akcent na ciemnym — strzałki/ikony, np. `.btn-icong`).
- Niebieski `#0071E3` (pomocniczy).
- Na ciemnym tekst biały / `#FFFFFFB3`; przezroczyste „glass" tła: `#FFFFFF0D`→hover
  `#FFFFFF26`; jasne tła sekcji `#1f39330d` (klasa `.many-whitebg`).

**Typografia:**
- `Prata` — serifowy **display** (hero „It's all about trust", duże H1, ~70–94px).
- `Cabin` — body, nawigacja, przyciski, formularze, etykiety (400/500/600). Dominująca.
- `DM Sans` — tekst w marquee usług.

## Struktura globalna

**Header** (`type: header`, sticky `top`, `z_index:999`) = ciemny „pill" `#000`
`border-radius:10px` z subtelnym box-shadow. Trzy kolumny 33/33/33:
- Lewa: linki `icon-list` (Home, **Services** z chevronem → otwiera popup mega-menu
  przez dynamic tag `popup` id 1407, Projects, Contact). Hover linku → pomarańcz.
- Środek: logo SVG.
- Prawa: **Lottie** (zielona kropka „loop") + „Open for work" + przycisk „Contact"
  z okrągłą ikoną (klasa `.btn-icon`).
- Osobny kontener „Tablet Header" (biały pasek + hamburger → popup Mobile Submenu id 88).

**Mega-menu Usług** (`Header-Submenu-Agenzi`, `type: popup`, `fadeInDown`, biały panel
pod headerem): lista usług `Design & UX (01) / Digital marketing (02) / Branding (03) /
Apps (04)` — każda = duży `heading` + numer + okrągła **ramkowana ikona strzałki**
(`.arrow-green-btn`, hover invert), na dole divider + „Reach out for a custom service".

**Mobile Submenu** (`type: popup`, `slideInDown`): biały panel, linki Cabin, rozwinięte
Services, przycisk „Reach out" (czarne tło, pomarańczowy tekst).

**Footer** (`type: footer`) — w Kicie (`Footer - Agenzi`).

## Sygnaturowe efekty / wzorce

### 1. Marquee usług (czysty HTML/CSS, bez bibliotek)
Widget `html` z własnym `.scroll-container/.scroll-content` + `@keyframes scroll{
to{transform:translateX(-1600px)}}`, `animation: scroll 35s linear infinite`,
`:hover{ animation-play-state: paused }`. Treść **zduplikowana** dla płynnej pętli;
separatory „✦". (Inne niż swiper-marquee z GreenBird — tu ręczny przewijacz.)

### 2. Przyciski z okrągłą ikoną (klasy `.btn-icon` / `.btn-icong`)
CSS w widgetcie `html` (powtarzany na podstronach): ikona chevron w przycisku dostaje
kółko tła — `.btn-icon .elementor-button-icon{ background:#EF5A33; border-radius:100%;
padding:7px }` (strzałka biała), a `.btn-icong` to wariant ciemny `#173330` ze strzałką
**limonkową** `#DAF42F`. Spójny język CTA w całym szablonie.

### 3. Hero z wyszukiwarką + „trust" typografią
H1 Prata z wyróżnionym słowem (kolor pomarańcz), pod spodem widget `search`. Sekcja
zaufania: rating gwiazdki + „Rated 5/5 on Trustpilot", „20 years of experience" jako
glass-button (`#FFFFFF0D`). Logo klientów w okrągłych „coin" (`.many-logo-wrap`
`#1f3933` + `.many-logo-outline` gradientowa obwódka).

### 4. Karty usług ze strzałką + karusel opinii
`.arrow-btn` (ikona-link wysoka 4em), opinie w swiperze ze strzałkami
(`.elementor-swiper-button-prev{ background:#DAF42F }`, ikona `#173330`).

### 5. Formularz kontaktu wielopolowy (`reachout-form`)
`form` Pro: name/email/phone/company/message + **radio** (budżet) + **checkbox**
(usługi). CSS układa radio/checkbox w 2 kolumny (`...col-100{ width:50% }`, na <600px
100%). Pola z miękkim cieniem; przycisk pomarańcz `#EF5A33`. Hero strony Contact = duże
zdjęcie + ciemny zarys, „Let's talk today" (Prata 70px).

## Podstrony

- **1. Homepage** — hero+search, marquee usług, karty usług, „Brands That Trust Us"
  (logo), opinie, sekcja „ready to scale" (`.many-whitebg`), CTA.
- **2. Subpages** — strona pojedynczej usługi/About: dużo `heading`/`icon`/`divider`,
  listy korzyści, rating, opinia.
- **3. Projects** — portfolio/case studies (obrazy + opisy + CTA), opinia.
- **4. Contact** — hero zdjęciowy + formularz `reachout-form` + „schedule a call".

## Powtarzalne komponenty (kopiuj między projektami)

- **CTA z kółkiem-ikoną** (`.btn-icon` pomarańcz / `.btn-icong` zielono-limonkowy).
- **Czysty CSS marquee** (duplikat treści + translateX + pauza na hover).
- **Mega-menu w popupie** (dynamic tag `popup`, panel pod sticky-headerem, fadeInDown).
- **Glass-button** `#FFFFFF0D`→`#FFFFFF26` i „coin" logo `#1f3933` + gradient ring.
- **Formularz z radio/checkbox w 2 kolumny** (CSS na `.elementor-col-100`).
- **Lottie „Open for work"** w headerze.

## Import / pułapki

1. **Cały Kit:** Elementor → *Narzędzia → Importuj Kit/Website* → `Agenzi Template.zip`
   (globalne kolory/typografia + header/footer/popupy z warunkami). ZIP zawiera sporo
   starszych/duplikowanych szablonów (Header Design, Footer Design, „REMOVE THIS POP-UP")
   — używaj wariantów „- Agenzi" (najnowsze).
2. **Pojedynczo:** importuj `.json`; popupy mega-menu/mobile podłącz pod właściwe dynamic
   tagi (`popup` id) w headerze, inaczej Services/hamburger nie otworzą menu.
3. **Bez Happy Addons** atrybuty `ha_*` są nieszkodliwe, ale widgety HA (jeśli użyte)
   wymagają wtyczki; **Lottie** wymaga źródła JSON animacji.
4. Tu globalne tokeny = realny wygląd (wyjątek wśród przepisów) — można edytować markę
   globalnie (Kolory/Typografia), zmiana propaguje się na całość.
5. Media → `template1.nicolaipalmkvist.com/...` (Kit ściąga, pojedyncze JSON nie).
