# Przepis: Roadtrip (camp/van — ciemny hero, ten sam silnik co Cloud9)

**Co to jest:** „adventure/roadtrip" landing w stylu Nicolai Palmkvist — **bliźniak
technologiczny [recipes/cloud9-roadtrip.md]** (identyczny silnik: Lenis + GSAP +
autorski `ViewportTriggeredMarquee`, układ Elementor Canvas), ale inny temat i paleta:
ciemny, nocny hero z kamperem („Breathe in peace. Breathe out the world."), rdzawo-
pomarańczowy akcent, **glassmorphizmowe pływające pigułki** (Road Trip / Under the Stars /
Serene Spots / New Horizons / Hello Adventure / Camping) i na dole **łukowy marquee
telefonów**.

**Podgląd na żywo:** https://nicolaipalmkvist.com/roadtrip-live-demo/
**Źródła** (w [`assets/roadtrip-template/`](../assets/roadtrip-template/)):
- `Roadtrip-template-.json` — pojedyncza strona (`type: page`, 2 sekcje, 4 widgety `html`).
- `info.txt` — **WAŻNE:** ustaw stronę na układ **Elementor Canvas** (bez header/footer).
- **Wymaga Elementor Pro**; CDN: Lenis 1.3.x, GSAP 3.12/3.13 + ScrollTrigger/SplitText/
  ScrollToPlugin. Cała logika w widgetach `html`.

## Różnice względem Cloud9 (to samo DNA, inna skóra)

| | Cloud9 (cloud9-roadtrip) | Roadtrip (ten) |
|---|---|---|
| Temat | agencja kreatywna | podróże/kamper |
| Paleta | róż/magenta | ciemny + rdza `#BD2E01` |
| Fonty | Anton + Bai Jamjuree | **Baskervville** (serif) + DM Sans |
| Hero | słowo-bohater + dym wokół auta | nocne zdjęcie kampera + zdania serif |
| Badge | pill „Place order" | **glassmorphizm** (`#glassm`, blur+saturate) |
| Silnik | Lenis+GSAP, `ViewportTriggeredMarquee`, left/right-cloud | **identyczny** |

## Wspólny silnik (szczegóły w cloud9-roadtrip.md)
- **Lenis + GSAP scaffold** (smooth scroll spięty z ScrollTrigger; SplitText/ScrollTo).
- **Łukowy marquee telefonów** `ViewportTriggeredMarquee`: `#marquee-container` →
  `.animation-clip` → `.image-item` (telefony, `aspect-ratio:1/2`, `border-radius:32px`)
  + centralny `.iphone-frame`; układ w łuk (`amplitude`/`arcMultiplier`), responsywna
  liczba kart, start na IntersectionObserver, reakcja na `resize`.
- **Krawędziowe maski „mgły"** `.left-cloud`/`.right-cloud` (`#E0DFDF→transparent` + `blur`).
- `.hero-section` `min-height:100vh` + overlay; `.promo-section` „Find beauty beyond the map".

## Sygnatura tego wariantu: glassmorphizmowe pigułki (`#glassm`)
Pływające chipy z ikoną i etykietą (Road Trip, Under the Stars…) na szkle:
```css
backdrop-filter: blur(20px) saturate(130%);
-webkit-backdrop-filter: blur(20px) saturate(130%);
border-radius: 12px 0 0 12px;   /* + warianty narożników; ikona w osobnym slocie */
```
Rozłożone absolutnie wokół hero — dekoracyjne CTA/etykiety kategorii wypraw.

## Powtarzalne komponenty
- Cały **silnik Cloud9/Roadtrip** (Lenis scaffold + arc marquee + cloud-masks) — patrz
  [components.md](../components.md) §8 i [recipes/cloud9-roadtrip.md]. Reuse: skopiuj 4
  widgety `html`, zachowaj klasy/ID (`#marquee-container`, `.animation-clip`, `.image-item`,
  `.iphone-frame`, `.left/right-cloud`, `#glassm`).
- **Glassmorphizmowe pigułki** (`backdrop-filter: blur+saturate`) — nowy wariant badge.
- Serif-hero (Baskervville) zamiast Anton-word — lżejszy, „lifestyle".

## Import / pułapki
1. Importuj `Roadtrip-template-.json` i **ustaw układ „Elementor Canvas"** (patrz `info.txt`).
2. Przenoś komplet 4 widgetów `html` + zachowaj klasy/ID (JS na nich polega). Liczba
   `.image-item` musi wystarczyć dla desktopu (JS pokazuje/ukrywa wg szerokości).
3. Biblioteki z CDN (Lenis/GSAP) — wymagają internetu.
4. To autorska, „one-off" strona (treść w `html`, nie w natywnych widgetach) — do
   hero/prezentacji, słabo edytowalna w WP. Jak Cloud9.
5. Media → `*.hostingersite.com/...` — podmień po imporcie.

> **Pokrewieństwo:** Roadtrip i [recipes/cloud9-roadtrip.md] to ten sam szablon-silnik w
> dwóch skórach. Budując nową „kodową" stronę z arc-marquee telefonów, wyjdź od któregokolwiek
> i podmień paletę/fonty/badge (Anton-word ↔ serif-hero, pill ↔ glassmorphizm).
