---
name: malki-motion-craft
description: >-
  Rzemiosło animacji, mikrointerakcji i scrollytellingu bez konfliktów między
  CSS/Tailwindem, GSAP + Lenis oraz mobilnym ruchem (React Native Reanimated /
  Flutter). Używaj zawsze przy projektowaniu przejść UI, przycisków, modali,
  gestów, animacji scrolla (ScrollTrigger, pin-spacer, SVG paths) oraz przy
  naprawianiu szarpiących lub wolnych animacji.
---

# Malki Motion Craft

Rozdzielaj ruch na **dwie niezależne warstwy**, żeby mikrointerakcje UI nigdy nie walczyły z kinowym scrollytellingiem GSAP.

## 1. Warstwa 1 — Mikrointerakcje UI i optyka (filozofia Emil Design Eng)

Stosuj **wyłącznie** dla interaktywnych kontrolek UI (przyciski, zakładki, przełączniki, modale, dropdowny, toasty, karty klikalne):

- **Czasy i krzywe:** `150ms–250ms`, mocne `ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`). Zero sztucznego `bounce` w biznesowym UI.
- **Dotykowe sprzężenie zwrotne:** `active:scale-[0.97]` na przyciskach i kontrolkach.
- **Kontekstowe pojawianie się:** popovery, dropdowny i modale skalują się z `0.95` do `1` (nigdy z `0`) z ustawionym `transform-origin` w miejscu wywołania.
- **Hover tylko dla urządzeń wskazujących:** owijaj efekty hover w `@media (hover: hover)` (lub warianty Tailwinda), żeby nie „kleiły się” po stuknięciu na telefonie.
- **Optyka detali:**
  - Koncentryczny `border-radius`: `radius_zewnętrzny = radius_wewnętrzny + padding`.
  - `tabular-nums` na wszystkich animowanych licznikach, cenach i pomiarach.
  - Animuj wyłącznie właściwości GPU: `transform`, `opacity` i `clip-path`. **Nigdy** `transition: all`, `width`, `height`, `top`, `left`.
  - Każda animacja UI musi być **przerywalna** — szybkie kliknięcie w połowie przejścia nie może powodować przeskoku ani blokady.

## 2. Warstwa 2 — Scrollytelling i wejścia kinowe (GSAP + Lenis)

Stosuj dla wejść Hero, przypiętych sekcji (`.pin-spacer`), rysowanych linii SVG i przejść ekranów (jak na `fusion.malkidesign.pl` i `opimal.pl`):

- **Wyłączenie spod limitów mikrointerakcji:** animacje wejścia Hero i sekwencje scrolla mają własny przedział (`0.6s–1.2s` lub płynne `scrub: true` / `scrub: 0.6`). Nie przycinaj ich do `250ms`.
- **TWARDA IZOLACJA GSAP vs TAILWIND (krytyczne):**
  - **NIGDY** nie dodawaj klas Tailwinda `transition-all`, `transition-transform` ani `transition` na elemencie animowanym przez `gsap.to()` / `gsap.from()` / `ScrollTrigger`. Dwa silniki interpolujące ten sam `transform` powodują szarpanie.
  - Jeśli element ma jednocześnie animację wejścia GSAP i hover CSS, rozdziel je na **wrapper (GSAP)** i **wewnętrzny element (hover CSS)**.
- **Czyszczenie w React 19:** wszystkie animacje GSAP zamykaj w `useGSAP()` z `@gsap/react` (z przekazaniem `scope: containerRef`). Pełny wzorzec integracji z `Lenis`: [references/gsap-lenis-react19.md](references/gsap-lenis-react19.md).
- **Współpraca z `greensock/gsap-skills`:** w projektach stron kreatywnych doinstaluj projektowo `npx skills add greensock/gsap-skills` dla szczegółów API pluginów GSAP; ten skill pilnuje gustu, warstwowania i izolacji z Tailwindem.

## 3. Ruch mobilny (React Native / Expo i Flutter)

Gdy pracujesz nad aplikacją mobilną, wczytaj [references/mobile-motion.md](references/mobile-motion.md):
- W React Native / Expo animacje i gesty (sheet, swipe, drag 1:1) działają **poza wątkiem JS** (Reanimated worklets + Gesture Handler + haptics).
- We Flutterze używaj fizyki sprężystej (`SpringSimulation`) lub krzywych `Curves.easeOutCubic` i `ImplicitlyAnimatedWidget` bez przebudowywania całych drzew.

## 4. Dostępność i kontrola ruchu

- Zawsze respektuj `prefers-reduced-motion: reduce` (w GSAP przez `gsap.matchMedia()` — wyłączaj przesunięcia i pinowanie, zostawiając natychmiastową widoczność treści).
- Na stronach showcase'owych (jak `malkidesign.pl`) rozważ jawny przełącznik `Wyłącz animacje` dla użytkowników wrażliwych na ruch.

## 5. Definition of Done (weryfikuj RAZ na końcu)

- [ ] Żaden element kontrolowany przez GSAP/ScrollTrigger nie ma klas Tailwinda `transition-all` / `transition-transform`.
- [ ] Brak `transition: all`; wszystkie przejścia animują wyłącznie `transform`, `opacity` lub `clip-path`.
- [ ] Wszystkie wywołania GSAP w React żyją w `useGSAP({ scope })` i poprawnie sprzątają po odmontowaniu (zero wycieków ScrollTrigger).
- [ ] Obsłużono `prefers-reduced-motion: reduce`, a kontrolki UI nie mają lepkich stanów hover na dotyku.
