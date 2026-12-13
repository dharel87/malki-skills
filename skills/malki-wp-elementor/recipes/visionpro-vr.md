# Przepis: Vision Pro / VR Glasses — „spread on scroll" (rozkładane karty)

**Co to jest:** efektowny, „kodowy" landing produktu tech (gogle VR) w stylu Nicolai
Palmkvist, którego sygnaturą jest **„spread on scroll"**: stos nałożonych kart-zdjęć
**rozkłada się w wachlarz** (offset X + Y + rotacja) w miarę przewijania. Plus animowane
wejście headera (fade+blur, reverse stagger), reveal nagłówka SplitText, Lenis smooth
scroll, pływające pigułki-hashtagi (#Technology, #VR Glasses, #Innovation, #Glasses).
Dwie skóry: **ciemna** i **jasna** (ten sam silnik).

**Podgląd na żywo:** https://nicolaipalmkvist.com/live-demo-spread-on-scroll/
**Źródła** (w [`assets/visionpro-vr/`](../assets/visionpro-vr/)):
- `VisionPro Dark Templae.json` — wersja ciemna.
- `VisionPro White Template.json` — wersja jasna (identyczny kod/efekt, inna paleta).
- (Brak `info.txt`, ale to single-page efekt — patrz pułapki; nagłówek wbudowany w stronę.)
- **Wymaga Elementor Pro** (+ HFE/Header-Footer nav, klasy `hfe-nav-menu`); CDN: Lenis,
  GSAP + ScrollTrigger + SplitText. Logika w 4 widgetach `html`.

## System marki

**Typografia:** `Krona One` — display/nagłówki (geometryczny, techniczny — „Innovation you
can see, hear and feel"); `DM Sans` — body; Roboto pomocniczo.
**Paleta:** Dark = czarne tło + neonowe karty (fiolet/magenta/pomarańcz z gogli VR);
White = jasne tło, te same neonowe karty. Pigułki-hashtagi w kolorach akcentu.

## Sygnaturowy efekt: spread on scroll (wachlarz kart)

Klasy `.showcase` (kontener) + karty (zdjęcia osób w goglach) + `.badge-showcase`
(hashtagi) + `.text-showcase`. Logika w widgecie `html` (Lenis + GSAP ScrollTrigger):

1. Karty startują **w stosie** (nałożone). Docelowe pozycje to **symetryczny wachlarz** —
   tablica wartości X/Y/rotacja, np.:
   ```js
   { x:-spacing*3.6, y:40,  rotation:-12 },
   { x:-spacing*2.4, y:-10, rotation:-6  },
   { x:-spacing*1.3, y:10,  rotation:-4  },
   { x:0,            y:10,  rotation:0   },   // środek
   { x: spacing*1…,  …,     rotation:+…  }, …  // prawa strona lustrzanie
   ```
   `spacing` skaluje rozstaw (responsywnie). Animacja podpięta pod **ScrollTrigger**
   (rozkładanie zsynchronizowane ze scrollem). Druga sekcja (Vision Pro) ma drugi,
   „schodkowy" wariant rozłożenia.
2. **Pigółki-hashtagi** (`.badge-showcase`) dosztukowane do kart, pojawiają się/odjeżdżają
   z rozkładaniem (popupy animowane GSAP-em).

## Inne efekty (wspólne z rodziną „kodową")

- **Lenis smooth scroll** (`new Lenis({ autoRaf:true })`) — jak Cloud9/Roadtrip.
- **Animowane wejście headera** (`initHeaderAnimation`): logo + `.hfe-nav-menu li` +
  toggle startują `opacity:0, y:50, filter:blur(10px)` → wjeżdżają z **reverse stagger**
  (`from:"end"`, each 0.15) `power2.out`. Ładny, „premium" entrance.
- **SplitText reveal** nagłówka `.text-landing` (litery/słowa).
- Podwójne strzałki „scroll" między sekcjami (divider/ikona).

## Powtarzalne komponenty
- **Spread-on-scroll wachlarz kart** (tablica X/Y/rotation + ScrollTrigger) — NOWY,
  mocny efekt galerii/produktu; krewniak łukowego marquee z Cloud9/Roadtrip (ten sam
  pomysł „karty układane krzywą", inny sterownik). Patrz [components.md](../components.md) §8.
- **Header entrance** (fade+blur, reverse stagger) — uniwersalny, do wyniesienia.
- **Lenis + GSAP + SplitText scaffold** — wspólny z Cloud9/Roadtrip.
- **Dwie skóry (Dark/White)** z jednego silnika — jak Juice V1/V2; oferuj klientowi wybór.

## Import / pułapki
1. Importuj wybraną wersję `.json`. Strona zawiera własny header (nav `hfe-nav-menu` z
   Header-Footer Elementor) — jeśli motyw ma globalny header, ustaw **Canvas** lub wyłącz
   globalny, by się nie dublował.
2. Przenoś komplet 4 widgetów `html` i zachowaj klasy (`.showcase`, `.badge-showcase`,
   `.text-showcase`, `.text-landing`, `.logo-container`, `.hfe-nav-menu`) — JS na nich polega.
3. Liczba kart musi odpowiadać długości tablicy pozycji (X/Y/rotation) — dodając kartę,
   dodaj wpis w tablicy (utrzymaj symetrię wachlarza).
4. Biblioteki z CDN (Lenis/GSAP/SplitText) — wymagają internetu.
5. To autorska, efektowa strona (treść/logika w `html`) — do hero/prezentacji produktu,
   słabo edytowalna w WP. Wybierz **Dark** lub **White** wg marki.

> **Pokrewieństwo:** należy do „kodowej rodziny" Nicolaia z [recipes/cloud9-roadtrip.md] /
> [recipes/roadtrip-template.md] (Lenis+GSAP+SplitText, karty układane po krzywej). Tam
> łuk-marquee telefonów; tu **wachlarz rozkładany na scroll**. Wspólny scaffold, inny układ.
