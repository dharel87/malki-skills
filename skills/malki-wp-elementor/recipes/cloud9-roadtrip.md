# Przepis: Cloud9 / Roadtrip (agencja — kodowy hero, Lenis + GSAP)

**Co to jest:** efektowny, „creative agency" landing w stylu Nicolai Palmkvist —
mocno **kodowy** (Lenis smooth scroll + GSAP ScrollTrigger/SplitText + autorski JS).
Hero: gigantyczne słowo Anton (np. „CL9DS") z samochodem i **różowym dymem**
rozstępującym się wokół liter, rozsypane pływające pigułki „Place order", a na dole
**łukowy „marquee" telefonów** (karty-zdjęcia ułożone w łuk, jeden centralny iPhone).
Różowo-magentowa paleta. To raczej **pojedyncza, autorska strona**, nie pełny multi-Kit.

**Podgląd na żywo:** https://nicolaipalmkvist.com/cloud9-agency-live-demo/
**Źródła** (w [`assets/cloud9-roadtrip/`](../assets/cloud9-roadtrip/)):
- `Cloud9 Agency Template.json` — pojedyncza strona (`type: page`, 2 sekcje, 4 widgety
  `html` z całym CSS/JS + obrazy/ikony Elementora).
- `info.txt` — **WAŻNE:** „Use the **Canvas** layout setting in Elementor for this template
  without a header or footer". Stronę ustaw na układ **Elementor Canvas** (bez nagłówka/stopki).
- **Wymaga Elementor Pro**; biblioteki z CDN: **Lenis** 1.3.x, **GSAP** 3.12/3.13 +
  ScrollTrigger + SplitText + ScrollToPlugin. Cała logika w widgetach `html`.

## System marki

**Kolory:** różowo-magentowe tło hero (gradient), biały tekst; „dym/chmura" =
jasnoszary `#E0DFDF` (maski krawędziowe). Karty usług z białym `icon-bg`.
**Typografia:**
- `Anton` — **gigantyczne** słowo-bohater hero (jak w Juice). Sygnatura.
- `Bai Jamjuree` — UI, pigułki „Place order", nagłówki promo, przyciski (wspólny font
  Nicolaia, jak GreenBird/Orange/Watermelon).

## Sygnaturowe efekty (wszystko w widgetach `html`)

### 1. Lenis + GSAP (fundament smooth scroll)
Widget `html` inicjuje `const lenis = new Lenis()`, spina z `ScrollTrigger.update`,
`gsap.ticker.add(t => lenis.raf(t*1000))`, `gsap.ticker.lagSmoothing(0)`. Rejestruje
`SplitText`, `ScrollTrigger`, `ScrollToPlugin`. To baza płynnego przewijania + reveal.
(Część animacji SplitText/scrollTo jest w kodzie zakomentowana — gotowa do włączenia.)

### 2. Hero „dym wokół liter" (left/right cloud)
Wielkie słowo Anton + obrazy (samochód, kłęby dymu). `.left-cloud`/`.right-cloud` =
`position:absolute`, `width:15%`, **gradient krawędziowy** `#E0DFDF→transparent` +
`filter: blur(5px)`, `z-index:100` — maskują brzegi, dając wrażenie dymu wychodzącego
poza kadr. Tło hero `min-height:100vh` + ciemny overlay gradientowy.

### 3. Pływające pigułki „Place order"
Rozsypane po hero pill-badge (Bai Jamjuree) z ikoną strzałki — dekoracyjne CTA
porozkładane absolutnie; część w marquee.

### 4. Łukowy „marquee" telefonów (autorski JS — najważniejszy)
`#marquee-container` (`height:100vh`, `min 800 / max 1200px`) → `.animation-clip`
(clip na środku) → kilka `.image-item` (telefony, `width:16vw`, `aspect-ratio:1/2`,
`border-radius:32px`) + centralny `.iphone-frame` (`33.5vw`). Klasa JS
**`ViewportTriggeredMarquee`**: układa karty w **łuk** (`amplitude`, `arcMultiplier`),
**responsywnie** zmienia liczbę widocznych (mobile 5 / tablet 7 / desktop ~11),
pozycjonuje centralny iPhone i startuje animację przez **IntersectionObserver**
(`hasAnimated`). Efekt: rząd telefonów wygięty w łuk, „wjeżdżający" gdy sekcja wchodzi
w widok. Reaguje na `resize`.

### 5. Karty usług + custom przycisk
Karty `.card-one…six` (Branding / Web Design / Strategy / …) z `.text-bar` + ikona na
białym `.icon-bg`. **Przycisk wtórny** budowany ręcznie: `.btn-secondary` (`-bg`,
`-inner`, `-icon` z SVG) zamiast natywnego buttona Elementora.

## Powtarzalne komponenty (kopiuj między projektami)

- **Lenis + GSAP scaffold** (smooth scroll + ScrollTrigger/SplitText) — uniwersalna baza
  do „kodowych" stron Nicolaia (warto wynieść jako wspólny snippet).
- **Łukowy marquee kart/telefonów** (`ViewportTriggeredMarquee`, arc + IntersectionObserver,
  responsywna liczba) — unikatowy, mocny efekt „portfolio/galeria”.
- **Krawędziowe maski „dymu/mgły"** (`.left/right-cloud`, gradient→transparent + blur).
- **Gigantyczny Anton word-hero** z obiektem na wierzchu — wspólny z [recipes/juice-template.md].
- **Pływające pill-badge** (Bai Jamjuree) i **ręczny przycisk** `.btn-secondary` z SVG.

## Import / pułapki

1. Importuj `Cloud9 Agency Template.json` przez *Szablony → Importuj* i **ustaw stronę na
   układ „Elementor Canvas"** (bez header/footer) — inaczej layout się rozjedzie (patrz `info.txt`).
2. Cała logika w 4 widgetach `html` — przy kopiowaniu sekcji przenoś je w komplecie i
   zachowaj klasy/ID (`#marquee-container`, `.animation-clip`, `.image-item`,
   `.iphone-frame`, `.left/right-cloud`, `.btn-secondary`). JS na nich polega.
3. Biblioteki ładowane z CDN (Lenis/GSAP) — wymagają internetu; wersje jak w pliku.
4. Liczba `.image-item` musi wystarczyć dla największego breakpointu (desktop pokazuje
   więcej kart); JS sam pokazuje/ukrywa nadmiar wg szerokości.
5. Media → `mintcream-gnu-256830.hostingersite.com/...` — po imporcie podmień obrazy/SVG.
6. To autorska, „one-off" strona — mniej edytowalna dla klienta niż szablony Kit (treść
   w `html`, nie w natywnych widgetach). Do prezentacji/hero, nie do rozbudowy w WP.
