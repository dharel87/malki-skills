---
name: malki-motion-craft
description: >-
  Projektuje i wdraża ruch w dwóch izolowanych warstwach: mikrointerakcje UI
  (filozofia Emil Design Eng), scrollytelling (GSAP + Lenis) oraz płynne gesty
  mobilne (React Native Reanimated / Flutter). Używaj przy animowaniu przycisków,
  modali, przejść, sekcji na scrollu oraz przy naprawie szarpiących animacji.
---

# Malki Motion Craft

Traktuj ruch jako **dwie odseparowane warstwy** — kontrolki UI reagują błyskawicznie, a scrollytelling ma własny, kinowy rytm i **twardą izolację** od klas przejść Tailwinda.

## Krok 1: Zidentyfikuj warstwę ruchu

1. **Warstwa UI (przyciski, zakładki, przełączniki, modale, dropdowny, karty):**
   - Czas `150–250ms`, krzywa `cubic-bezier(0.22, 1, 0.36, 1)`, reakcja naciśnięcia `active:scale-[0.97]`.
   - Popovery i modale wchodzą skalą `0.95 → 1` z kontekstowym `transform-origin`.
   - Efekty hover owijaj w `@media (hover: hover)`, zachowuj koncentryczny `border-radius` (`zewnętrzny = wewnętrzny + padding`) oraz `tabular-nums` na animowanych liczbach.
   - Animuj wyłącznie właściwości GPU (`transform`, `opacity`, `clip-path`) w jawnie nazwanych przejściach; każda animacja UI pozostaje w pełni przerywalna w połowie ruchu.

2. **Warstwa Scrollytelling (Hero, przypięte sekcje `.pin-spacer`, ścieżki SVG, przejścia ekranów):**
   - Wczytaj [references/gsap-lenis-react19.md](references/gsap-lenis-react19.md) dla bezwyciekowego wzorca `Lenis` + `ScrollTrigger` + `useGSAP({ scope })`.
   - Stosuj kinowe czasy (`0.6s–1.2s` lub płynne `scrub: 0.6`) — są niezależne od limitu `250ms` warstwy UI.
   - **Twarda izolacja GSAP vs Tailwind:** element sterowany przez GSAP posiada **wyłącznie** animację GSAP (bez klas `transition-all` / `transition-transform`). Gdy potrzebujesz jednocześnie wejścia GSAP i hovera CSS, rozdziel je na zewnętrzny wrapper (GSAP) i element wewnętrzny (CSS).
   - W projektach stron kreatywnych korzystaj równolegle z projektowego `greensock/gsap-skills`.

3. **Warstwa Mobilna (React Native / Expo i Flutter):**
   - Wczytaj [references/mobile-motion.md](references/mobile-motion.md) — gesty 1:1, fizyka sprężysta poza wątkiem JS (Reanimated + Gesture Handler) lub `SpringSimulation` / `Curves.easeOutCubic` we Flutterze + oszczędny haptics.

## Krok 2: Dostępność ruchu

- Obsłuż `prefers-reduced-motion: reduce` (w GSAP przez `gsap.matchMedia()` — natychmiastowa widoczność treści bez przesunięć i pinowania).
- Na stronach showcase'owych udostępnij jawny przełącznik `Wyłącz animacje`.

## Kryterium ukończenia

Każdy animowany element należy jednoznacznie do jednej warstwy (zero nakładania GSAP + Tailwind `transition-*`), animowane są wyłącznie właściwości GPU, wszystkie instancje GSAP sprzątają po sobie w `useGSAP({ scope })`, a `prefers-reduced-motion` pozostawia pełną czytelność treści.
