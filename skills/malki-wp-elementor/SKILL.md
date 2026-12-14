---
name: malki-wp-elementor
description: >-
  Buduje i modyfikuje strony WWW w WordPressie z Elementor Pro jako
  importowalne szablony .json i pełne Kity .zip na bazie biblioteki 30+
  przepisów (styl Nicolai Palmkvist) i 90+ gotowych szablonów źródłowych.
  Używaj w projektach WordPress / Elementor Pro (dla natywnych bloków
  Gutenberga użyj WordPress/agent-skills; dla stron React/Vite użyj
  malki-web-atelier).
---

# Malki WP Elementor (na bazie Nicolai)

Twórz strony dla **WordPress + Elementor Pro**, które są w pełni edytowalne przez klienta i gotowe do bezbłędnego importu (`.json` lub Kit `.zip`).

## Krok 1: Dobierz właściwy przepis i komponenty

1. Sprawdź wspólną bibliotekę wzorców w [components.md](components.md) (przyciski `.btn1`–`.btn3`, marquee, nav-pill, `reachout-form`, efekty scroll-driven).
2. Wybierz pasujący przepis z tabeli poniżej i wczytaj jego plik w `recipes/` wraz ze źródłowym JSON/Kit w `assets/<nazwa-przepisu>/`.
3. Dla natywnych bloków Gutenberga, motywów blokowych, wtyczek PHP i WP-CLI korzystaj z projektowego `WordPress/agent-skills`; dla końcowego SEO/GEO i RODO — z `malki-ship-ready`.

## Krok 2: Zbuduj importowalny szablon i sprawdź kryterium ukończenia

- Trzymaj treści w natywnych widgetach Elementora (`heading`, `text-editor`, `button`), a logikę GSAP/JS wyłącznie w widgecie `html` lub `custom_css`, zachowując pełną zgodność `_element_id` ze skryptami.
- **Kryterium ukończenia:** wygenerowany plik `.json` ma poprawną składnię JSON, zachowane pola `version`/`type`/`content`, unikalne 7-znakowe hex `id`, w pełni edytowalne teksty w natywnych widgetach oraz spójne `_element_id` dla każdego skryptu.

> Każdy przykład w bibliotece to jeden przepis w `recipes/` + pliki źródłowe w `assets/<nazwa-przepisu>/`. Skill jest rozszerzalny — nowe realizacje dopisuj do tabeli poniżej.

## Biblioteka komponentów (zacznij tutaj)

Nicolai reużywa stałą warstwę komponentów między projektami (CTA z kółkiem, animowany
`.btn1`, marquee, nav-pill, formularz `reachout-form`, silnik sklepu, slidery fullPage,
efekty scroll-driven, mikrointerakcje kart). Zanim odtworzysz stronę od zera, sprawdź
**[components.md](components.md)** — jedno źródło prawdy dla wzorców; przepisy poniżej
dokładają kontekst i 1–2 autorskie efekty na szablon.

## Indeks przepisów

| Przepis | Efekt | Plik |
|---|---|---|
| Scroll-scrub video | Odtwarzanie wideo sterowane przewijaniem (przewijasz → film "przewija się" klatka po klatce). Wideo przyklejone (sticky), wysoka sekcja-trigger steruje `currentTime`. | [recipes/scroll-video-scrub.md](recipes/scroll-video-scrub.md) |
| GreenBird Agency | Pełna ciemna strona agencji eco (4 podstrony + header/footer/popup) jako Elementor Kit. Marquee logo/opinii, scroll text-reveal (GSAP), toggle Do/Don't, formularz Pro, pill-nav. | [recipes/greenbird-agency.md](recipes/greenbird-agency.md) |
| Oak Wood Studios | Luksusowy ciemny katalog (4 strony, Kit). „Card system" 16px, font Forum/Satoshi, blur-reveal liter, bento hover (scale/go-up/go-left), Ken Burns hero, off-canvas menu, hamburger z dividerów. | [recipes/oak-studio.md](recipes/oak-studio.md) |
| Fashion Template (Puffer Jacket) | Landing modowy z „latającymi" produktami (fullPage.js, 4 stany + zmiana koloru tła per sekcja) + strona produktu WooCommerce (sticky 50/50, custom ATC, pigułki wariantów, ACF taby). Montserrat/DM Sans/Inter. | [recipes/fashion-template.md](recipes/fashion-template.md) |
| Agenzi (agencja digital) | Wielopodstronowa agencja (Kit). Ciemna zieleń #173330 + pomarańcz/limonka, Prata/Cabin, mega-menu Usług w popupie, czysty CSS marquee, CTA z kółkiem-ikoną, Lottie, formularz radio/checkbox. Globalne tokeny = realny wygląd. | [recipes/agenzi-template.md](recipes/agenzi-template.md) |
| Nordicus (architektura) | Kinowa pracownia architektoniczna (4 strony, Kit). Ciemne full-bleed zdjęcia, Playfair Display/DM Sans, scroll-parallax (Motion Effects), „SCROLL DOWN", sekcje-projekty, animowany przycisk „fill", CTA z kółkiem-ikoną, stopka 70vh. | [recipes/nordicus-template.md](recipes/nordicus-template.md) |
| Orange Running Club | Klub biegowy (5 stron, Kit) — bliźniak GreenBird. Pomarańcz #FF4D00 + leśna zieleń, Bai Jamjuree/DM Sans, marquee, hero wideo/Ken Burns/fixed parallax, warstwowe ramki „device" ze statystykami, liczniki, formularz z dolną kreską. | [recipes/orange-running-club.md](recipes/orange-running-club.md) |
| Juice Template (Suja) | Pełnoekranowy slider smaków napoju (fullPage.js + GSAP): butelka + gigantyczny Anton H1, morph radialnego gradientu per smak (zielony/różowy/pomarańcz/fiolet), scale-in sekcji, warstwa UI fixed. Dwie wersje: V1 hybryda Elementor, V2 czysto kodowa. | [recipes/juice-template.md](recipes/juice-template.md) |
| Milano (sklep WooCommerce) | Pełny jasny sklep modowy (Theme Builder: Header/Shop/loop-item/Single Product/About). DM Sans/Inter, swap-zdjęcia-on-hover (ACF), quick-add, sticky menu kategorii, side-cart, Single Product sticky 50/50 + custom ATC + taby ACF. Backup .wpress (All-in-One WP Migration). | [recipes/milano-ecommerce.md](recipes/milano-ecommerce.md) |
| Cloud9 (agencja) | Kodowy landing agencji (Elementor Canvas, 1 strona). Lenis + GSAP (ScrollTrigger/SplitText), Anton word-hero z różowym dymem (maski .left/right-cloud), pływające pill „Place order", autorski łukowy marquee telefonów (ViewportTriggeredMarquee). Bai Jamjuree. | [recipes/cloud9-roadtrip.md](recipes/cloud9-roadtrip.md) |
| Roadtrip (camp/van) | **Bliźniak Cloud9** (ten sam silnik Lenis+GSAP+ViewportTriggeredMarquee, Canvas). Ciemny nocny hero z kamperem, rdza #BD2E01, serif Baskervville, glassmorphizmowe pływające pigułki (#glassm), łukowy marquee telefonów. | [recipes/roadtrip-template.md](recipes/roadtrip-template.md) |
| Vision Pro / VR Glasses | Kodowy landing produktu tech. Sygnatura: **spread on scroll** (stos kart rozkłada się w wachlarz X/Y/rotation, ScrollTrigger). Lenis+GSAP+SplitText, header entrance (fade+blur, reverse stagger), Krona One/DM Sans, pigułki-hashtagi. Dwie skóry: Dark/White. | [recipes/visionpro-vr.md](recipes/visionpro-vr.md) |
| Forest Tower Denmark *(snippet/demo)* | Łączy 2 znane efekty w leśnej palecie: **image-expand** (sticky-circle, czyste źródło `Image-expand-section.json`) + **clip-path reveal** ze sticky-stack i morphem tła (brązy). Nic nowego silnikowo. | [recipes/forest-tower-denmark.md](recipes/forest-tower-denmark.md) |
| Nested Tabs (video switcher) *(snippet)* | Pokaz produktu: rząd **ikon** (SVG normal/active) przełącza panele z autoplay-loop-mute wideo — natywny Elementor Pro `nested-tabs`, **bez kodu**. DM Sans/Manrope, fiolet #8D5CE1. | [recipes/nested-tabs-video.md](recipes/nested-tabs-video.md) |
| Navigation menu for SaaS *(menu/nav)* | Pływający split-header SaaS: **dwie wyspy-pigułki** (lewa logo+nav z dropdownem „Functionalities", prawa Sign in+Get access+hamburger), obie **hide-then-reveal na scroll** (`#menuhopin`/`#menuhopin-right`) + popup hamburgera (JetElements). Montserrat, niebieski. | [recipes/saas-nav-menu.md](recipes/saas-nav-menu.md) |
| Cool Buttons *(komponent)* | Ściągawka 3 animowanych przycisków (czysty CSS): `.btn1` icon-fill, `.btn2` dot→fill, `.btn3` running-text. **Kanoniczne źródło `.btn1`**. Limonka/niebieski, DM Sans/Montserrat. | [recipes/cool-buttons.md](recipes/cool-buttons.md) |
| Cybertruck Wave *(snippet)* | Galeria coverflow na hover (czysty CSS, bez JS): rząd kart w `perspective`, hover wypycha `translateZ`, sąsiednie odchylają się `rotateY`+grayscale (fala). Reveal tytuł+przycisk. Krona One/Manrope. | [recipes/cybertruck-wave.md](recipes/cybertruck-wave.md) |
| Sneaker Drop Page *(snippet)* | **Silnik Juice** (fullPage.js + GSAP scale-in + morph radialnego gradientu per sekcja) jako drop butów: 4 kolory, selektor koloru/rozmiaru (okrągłe pigułki `a:before padding-top:100%`), warstwa UI fixed. Anton/DM Sans, lime #BEE200. | [recipes/sneaker-drop.md](recipes/sneaker-drop.md) |
| Horizontal Image Scroll *(snippet)* | Rzędy zdjęć przesuwane poziomo na scroll przez **natywne Motion Effects translateX** (sąsiednie rzędy przeciwnie) — **bez wtyczki/kodu**. Full-bleed (-90px). Bebas Neue/Manrope, fiolet #8D5CE1. | [recipes/horizontal-image-scroll.md](recipes/horizontal-image-scroll.md) |
| Full Page Snap Scroll *(snippet)* | Pełnoekranowe sekcje snapujące (fullPage.js + GSAP): tekst out↑/in↓, **morph tła+koloru per sekcja** z `data-bg`/`data-text-color`, dynamiczne słowo, rosnąca linia, podwójny „SCROLL DOWN". Uniwersalny szkielet SNAP 1–4. DM Sans. | [recipes/snap-scroll.md](recipes/snap-scroll.md) |
| Full Page Snap — image hero *(snippet)* | **Produkcyjny wariant snap-scroll**: obrazowe sekcje-hero + **CSS Ken Burns per sekcja**, nakładające „Bottom" sekcje (ujemny margin), nav `moveTo`, fixed-parallax. Open Sans/DM Sans, motyw „SCROLL TRIGGER". | [recipes/full-page-snap-scroll.md](recipes/full-page-snap-scroll.md) |
| Bento Grid *(snippet/layout)* | Mozaika kart (czysty flex Elementora, bez JS): rzędy z % szerokości + radius 20 + gap 20 + 2–3 kolory tła. Zielona marka #1C3F3A + limonka, Figtree. Edytowalny szkielet bento. | [recipes/bento-grid.md](recipes/bento-grid.md) |
| Nike Shoe Rotate *(snippet)* | Produkt „obraca się" na scroll (GSAP): N obrazów-szprych obracanych wokół dalekiej osi `transformOrigin:0% 2300px`, scroll obraca tarczę → obrót produktu. Czyste źródło `Nike-shoe-only-section.json`. | [recipes/nike-shoe-rotate.md](recipes/nike-shoe-rotate.md) |
| Boat Website (Black Beard) *(szablony)* | Dealer łodzi: hero z **wyszukiwarką inwentarza** + rząd kategorii, mega-menu (popup) i dedykowana **strona wyników wyszukiwania** (Theme Builder). Prata/Cabin, żółty akcent. Rodzina Agenzi (arrow-green-btn, btn-icon, popup submenu). | [recipes/boat-template.md](recipes/boat-template.md) |
| Cruise Ship Hero *(sekcja hero)* | Pełnoekranowy hero z **wideo w tle** (Ken Burns + dark overlay) + sticky pill-header, glass-badge eyebrow, serif H1 (El Messiri), pill-buttony, pionowy „Scroll" + strzałka, social. El Messiri/Karla/DM Sans. Samodzielny, przeklejalny. | [recipes/cruise-ship-hero.md](recipes/cruise-ship-hero.md) |
| Ice Cream Hero *(sekcja hero)* | Hero z **split-headline opływającym centralny produkt/wideo** + bg video (5s pętla, fallback), pływające PNG z **CSS Ken Burns** (.choco), podwójny pionowy „SCROLL DOWN", sticky-bottom bar. DM Sans 900, czysty Elementor (bez JS). | [recipes/ice-cream-hero.md](recipes/ice-cream-hero.md) |
| Vertical Looping Hero *(sekcja hero)* | Hero streamingowy: **3 pionowe kolumny plakatów w pętli** (czysty CSS `translateY`, różne prędkości, środkowa reverse, maska zanikania, limonkowy glow). Krona One/DM Sans, ciemny + lime #D7EF43. Pionowy brat marquee. | [recipes/vertical-looping-hero.md](recipes/vertical-looping-hero.md) |
| Juiceleon Hero *(sekcja hero)* | Hero produktu z **glassmorphizmowym UI na tle wideo** (bez JS): frosted karta `.card` (backdrop-filter blur+saturate) + okrągłe frosted pigułki ml (`a:before padding-top:100%`+szkło) + szklane buttony. Zielona paleta, DM Sans. | [recipes/juiceleon-hero.md](recipes/juiceleon-hero.md) |
| Northbound (agencja) *(master)* | Pełny Kit agencji = **„kitchen sink" całej biblioteki**: w jednym szablonie btn1/btn3, sticky-circle, clip-path reveal, rotate-on-scroll, marquee, toggle Do/Don't + NOWE: hide-then-reveal header, glassm, rotujący badge text-path, blur-in char reveal, horizontal scroll panels. Kameron/Montserrat, niebieski #0071E3. | [recipes/northbound-agency.md](recipes/northbound-agency.md) |
| Reveal Content On Scroll *(snippet)* | Sekcja: sticky kolumna zdjęć + treść po lewej; przy scrollu zdjęcie odsłania się `clip-path: inset(100%→0%)` (GSAP scrub) i tło morphuje kolor per sekcja. Gotowy efekt do wstawienia. | [recipes/reveal-content-on-scroll.md](recipes/reveal-content-on-scroll.md) |
| Wave Wood (meble z drewna) | Ciepła marka mebli (4 strony, Kit). Kremowe tła + brązy #702D1D/#3D1E14, Cabin, sygnaturowy „sticky-circle reveal" (koło rośnie do pełnego zdjęcia na scroll), liczniki, karty-zdjęcia. Reużywa btn1/btn-icon/marquee/reachout-form (Agenzi/Nordicus). | [recipes/wave-wood.md](recipes/wave-wood.md) |

## Fundamenty formatu Elementor JSON

Każdy szablon strony to plik `.json` o strukturze:

```json
{
  "content": [ /* tablica sekcji najwyższego poziomu (elType: container) */ ],
  "page_settings": [],
  "version": "0.4",
  "title": "Nazwa szablonu",
  "type": "page"
}
```

Hierarchia: `container` (sekcja/kolumna, model flex) → zagnieżdżone `container` →
`widget` (np. `heading`, `button`, `text-editor`, `image`, `video`, `html`,
`icon-list`, `social-icons`).

Każdy element ma:
- `id` — unikalny hash (przy tworzeniu od zera generuj 7‑znakowe hexy, np. `a1b2c3d`).
- `elType` — `container` lub `widget`.
- `widgetType` — tylko dla `widget` (np. `heading`).
- `settings` — obiekt z ustawieniami (treść, layout flex, typografia, tła, custom CSS).
- `elements` — dzieci.

Najważniejsze pola `settings`:
- `content_width`: `"full"` (kontener pełnej szerokości) lub brak (boxed).
- `flex_direction`: `"row"` / `"column"`.
- `min_height`: `{"unit":"vh|px","size":N,"sizes":[]}` — kluczowe dla sekcji-triggerów.
- `_element_id`: CSS ID elementu (to nim celują skrypty/CSS, np. `#container`).
- `custom_css`: CSS scoped przez słowo `selector` (Elementor podmienia je na ten element).
- `sticky`: `"top"` + `sticky_parent: "yes"` — przyklejanie w obrębie rodzica.
- `_z_index` — warstwowanie.

## Dwa formaty importu

1. **Pojedynczy szablon** (`.json`) — jedna strona/sekcja/header/footer/popup.
   Import przez *Szablony → Zapisane szablony → Importuj*. Pole `type` mówi czym jest
   (`page` / `header` / `footer` / `popup`). Tak wyglądają np. pliki Watermelon i
   pojedyncze pliki GreenBird.
2. **Pełny Kit / Website** (`.zip`) — eksport całej witryny: `manifest.json`
   (lista szablonów + warunki + wymagane pluginy), `site-settings.json` (globalne
   kolory/typografia), `templates/*`, `content/page/*`, menu, taksonomie.
   Import przez *Elementor → Narzędzia → Importuj Kit/Website*. Wciąga wszystko naraz
   wraz z mediami. Tak wygląda `Green Brid Template.zip`.

> ⚠️ Globalne kolory/typografia w Kicie bywają domyślne Elementora — realny system
> marki często siedzi **inline w widgetach**. Sprawdzaj wartości inline, nie zakładaj
> że globalne tokeny = wygląd strony.

## Zasady pracy

1. **Importowalność ponad wszystko.** Wynik ma się zaimportować w Elementor:
   *Szablony → Zapisane szablony → Importuj szablon* (lub na stronie:
   *prawy panel → ikona folderu*). Nie psuj struktury JSON, zachowuj `version`/`type`.
2. **Edytowalność w WP.** Treść (nagłówki, teksty, przyciski) trzymaj w natywnych
   widgetach Elementora (`heading`, `text-editor`, `button`), żeby klient mógł to
   edytować klikając — NIE wklejaj tekstu na sztywno do widgetu `html`.
3. **Logikę/animacje** umieszczaj w widgetcie `html` (skrypty GSAP + biblioteki z CDN)
   lub w *Custom CSS*. To jedyne miejsce na JS w czystym Elementorze.
4. **Media.** W szablonach URL-e mediów wskazują na `wp-content/uploads/...` z domeny
   źródłowej (np. `nicolaipalmkvist.com`). Po imporcie klient podmienia media na własne
   w panelu. Przy budowie nowej strony zostaw placeholdery lub własne uploady.
5. **Zależności CSS/JS są oparte o `_element_id`.** Jeśli skrypt celuje w `#container`,
   odpowiedni kontener MUSI mieć `_element_id: "container"`. Pilnuj tej zgodności.
6. **Bazuj na działających źródłach.** Zanim zbudujesz od zera, sprawdź czy pasujący
   przepis już istnieje w `recipes/` i wyjdź od jego szablonu w `assets/`.

## Dodawanie nowego przepisu (gdy użytkownik pokaże kolejną stronę)

1. Skopiuj plik źródłowy (JSON / wideo) do `assets/<nazwa-przepisu>/`.
2. Przeanalizuj JSON strukturalnie (Python/`json`): policz elementy, wyciągnij widgety
   `html`, custom CSS, `_element_id`, wysokości, sticky.
3. Napisz `recipes/<nazwa-przepisu>.md`: co robi efekt, jak działa mechanizm,
   kluczowe ustawienia, jak odtworzyć/zmodyfikować, pułapki.
4. Dopisz wiersz do tabeli „Indeks przepisów" powyżej.
