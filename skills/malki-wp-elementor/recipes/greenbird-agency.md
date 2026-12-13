# Przepis: GreenBird Agency (pełna strona wielopodstronowa)

**Co to jest:** kompletna, ciemna (czarne tło) strona agencji „eco/sustainable"
w stylu Nicolai Palmkvist — 4 podstrony + globalny header, footer, menu popup.
Estetyka: czarne tło, zaokrąglone karty, akcent zielony/limonkowy, duża display
typografia, sekcje-kafelki (bento), nieskończone marquee (logo + opinie), reveal
tekstu na scroll, interaktywny toggle Do/Don't.

**Źródła** (w [`assets/greenbird-agency/`](../assets/greenbird-agency/)):
- `Green Brid Template.zip` — **pełny Elementor Kit** (site export): globalne
  ustawienia, wszystkie szablony, treść stron, menu. To jest najpełniejszy import.
- Pojedyncze szablony do importu osobno: `1. Homepage`, `2. What We Do`,
  `3. About us`, `4. Contact`, `Header`, `Footer`, `Menu Popup`.
- Plugins wymagane: **Elementor + Elementor Pro** (3.30+). Form, Popup, Nav Menu,
  nested-carousel/accordion to widgety Pro.

## Dwie ścieżki importu

1. **Cała witryna naraz** — Elementor → *Narzędzia → Importuj Kit/Website* → wskaż
   `Green Brid Template.zip`. Wciąga globalne kolory/typografię, header/footer
   (z warunkami wyświetlania), popup, wszystkie strony i menu. Najszybsze.
2. **Element po elemencie** — importuj pojedyncze `.json` przez *Szablony →
   Zapisane szablony → Importuj*. Header/Footer/Popup to osobne typy
   (`type: header/footer/popup`) — ustaw warunki wyświetlania ręcznie po imporcie.

## System marki (REALNY — inline w widgetach)

> ⚠️ Globalne kolory/typografia w Kicie to w większości **domyślne Elementora**
> (Roboto, #61CE70). Prawdziwy design jest zapisany inline w widgetach. Trzymaj się
> poniższych wartości, nie globalnych tokenów.

**Kolory:**
- Tło główne: `#000000`
- Karty/sekcje ciemne: `#1C1C1C`, `#191919`
- Tekst/elementy: `#FFFFFF`
- Brand zielony (ciemny): `#164236` / `#18533A`
- Akcent limonkowy: `#D5E993` / `#D7F09C` (gradienty, podświetlenia nagłówków)
- „Don't" / błąd: `#EE4444`
- Jasne tło sekcji: `#F6F6F6`
- Półprzezroczyste overlaye: `#000000D1`, `#1F1F1FCC`, `#E2E2E287`

**Typografia:**
- `Bai Jamjuree` (waga 500) — duże display nagłówki (hero, sekcje, liczby).
- `DM Sans` (400/500) — body, menu, formularze, listy, opinie. Najczęstsza.
- `Plus Jakarta Sans` (500) — tekst logo + przyciski nav.

**Komponenty wizualne:**
- Mocno zaokrąglone rogi: karty `border-radius: 10px`; przyciski/nav „pill"
  `border-radius: 100–200px`.
- Przyciski: białe tło + czarny tekst, przy hover → przezroczyste tło + biała
  ramka (`button_background_hover_color: #00000000`, `border: 1px #FFF`).

## Struktura (globalne części)

**Header** (`type: header`): dwa warianty w jednym szablonie — Desktop (logo •
nav-menu w „pill" `#191919` • przycisk „Let's Talk Green") i Mobile (logo + ikona
hamburgera otwierająca popup przez dynamic tag `popup`). Widget `html` dokłada CSS
hovera menu (białe pill na aktywnym/hover). `z_index: 100`, tło `#000`.

**Menu Popup** (`type: popup`): pełnoekranowy czarny popup (`prevent_scroll: yes`,
`entrance: fadeInDown`). Logo + ikona „+" obrócona 45° (zamknięcie przez dynamic tag
`popup action=close`), duża lista linków (Bai Jamjuree) + dane kontaktowe.

**Footer** (`type: footer`, `min_height: 100vh`): to właściwie **sekcja kontaktowa**
— lewy kafel ze zdjęciem + gradientowy overlay (lime→ciemna zieleń, `228deg`) i
nagłówkiem „Fill out the form…", prawy czarny kafel z **wielopolowym formularzem**
(`widget: form`, klasa `.flowspace-form`). Pod spodem pasek nawigacji + „Privacy/Terms".

## Podstrony i efekty

### 1. Homepage
Sekcje: Hero (zdjęcie biura + ciemny overlay, H1 „Helping Sustainable Brands Grow
Smarter", przyciski, pasek logo klientów) → „What we offer" (siatka kafli/bento z
`icon-box`) → sekcja reveal tekstu → opinie (marquee) → CTA. Efekty:
- **Marquee logotypów** (`image-carousel` + swiper): `transition-timing-function:
  linear`, maska gradientowa na krawędziach (`.logobg-wrapper { mask-image: linear-
  gradient(...) }`) dla płynnego zanikania.
- **Marquee opinii** w obu kierunkach: `.flowspace-testimonial .swiper-wrapper {
  animation: scroll 30s linear infinite }` oraz `…-rv { … reverse }`,
  `@keyframes scroll { to { transform: translateX(calc(-100% - 2rem)) } }`.
- **Reveal tekstu na scroll** (GSAP 3.11.5 + ScrollTrigger): klasa
  `.color-changing-text` używa `background-clip: text` + `-webkit-text-fill-color:
  transparent`, a `gsap.to(section, {scrollTrigger:{start:'top 80%', end:'50% 50%',
  scrub:true, onUpdate}})` zmienia stop gradientu wraz z postępem scrolla — tekst
  „zapala się" od lewej podczas przewijania.

### 2. What We Do
Usługi: `image-box` / `nested-carousel` (Pro) z opisami, listy cech (`icon-list`),
opinie (marquee). Ten sam header/footer/marquee co reszta.

### 3. About us
Sekcja zespołu/wartości; **interaktywny toggle „Do / Don't"** (widget `html`):
`:root{ --toggle-background-color:#18533a; --dont-color:#ee4444 }`, animacje wejścia
`@keyframes cfadeInRight / dfadeInRight` (klasy `.anim`, `.anim2`), przełącznik
(`.toggle`/`.toggle-slider`) zmienia listę „rzeczy które robimy / których nie".
Dodatkowo `nested-accordion` (FAQ) i siatka `icon-box`.

### 4. Contact
Formularz wielopolowy (`form`, Pro) na czarnym kaflu (name/phone/email/location-
select/employees/message; przycisk „Lets walk the walk"), mapa kafli kontaktowych
(`image-box`), `nested-carousel`. CSS: focus pól → biała ramka.

## Wzorce wielokrotnego użytku (kopiuj między projektami)

- **Marquee (logo / opinie):** blok `@keyframes scroll` + `animation: scroll Ns
  linear infinite [reverse]` na `.swiper-wrapper`; maska gradientowa na krawędziach.
- **Scroll text reveal:** GSAP ScrollTrigger + `background-clip:text` (patrz wyżej).
- **Pill nav z hover:** nav-menu w kontenerze `#191919` `border-radius:100–200px`;
  CSS w widgetcie `html`: aktywny/hover item → białe tło, `border-radius:100px`.
- **Kafel ze zdjęciem + gradientowy overlay:** kontener `background_image` +
  `background_overlay_background: gradient`, kolory marki, `border-radius:10px`.
- **Header desktop/mobile + popup menu:** dwa kontenery z `hide_*`, ikona
  hamburgera → dynamic tag `popup`, popup z `prevent_scroll` i fadeInDown.

## Pułapki

- Wymaga **Elementor Pro** (form, popup, nav-menu, nested-*). Bez Pro część widgetów
  się nie zaimportuje.
- Media wskazują na `yellow-magpie-125839.hostingersite.com/wp-content/uploads/...` —
  po imporcie podmień na własne (Kit ściąga je, pojedyncze JSON-y nie).
- Globalne tokeny ≠ realny wygląd (patrz „System marki"). Przy rozbudowie używaj
  wartości inline, żeby nie rozjechać stylu.
- `_element_id` / klasy CSS (`.color-changing-text`, `.flowspace-*`, `.toggle`)
  muszą zgadzać się ze skryptami w widgetach `html` — przy kopiowaniu sekcji
  przenoś też odpowiedni widget `html`.
