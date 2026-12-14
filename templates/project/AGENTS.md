# AGENTS.md — Wspólny punkt wejścia (Antigravity + Codex + Claude Code)

Przed większym zadaniem przeczytaj `SPEC.md`, `PRODUCT.md` i `DESIGN.md`. Nie powielaj reguł z poszczególnych skilli — traktuj je jako jedyne źródło prawdy:

- **Nie wiesz od czego zacząć lub kończysz fazę:** uruchom `malki-start` *(zawiera mapę faz i `PHASE-BOUNDARIES.md`)*.
- **Nowa strona WWW lub przebudowa:** `malki-web-atelier` *(zawsze zaczyna od prototypu 3 wariantów `?variant=A|B|C` przed kodem docelowym)*.
- **Animacje i scrollytelling:** `malki-motion-craft` *(twarda izolacja GSAP od klas `transition-*` Tailwinda)*.
- **Aplikacje mobilne (Expo / Flutter / iOS / Android):** `malki-mobile-ui`.
- **WordPress + Elementor Pro:** `malki-wp-elementor`.
- **Końcowa weryfikacja i wdrożenie (raz na końcu etapu):** `malki-design-audit` (lekki Playwright CLI `rwd-check.mjs`) → `malki-ship-ready` (Ponytail, bezpieczeństwo, RODO, SEO + GEO `llms.txt`).

## Niezmienniki projektu
- **Izolacja projektowa skilli:** zewnętrzne skille (GSAP, Three.js, React/Vercel, Supabase, Expo/Flutter, WordPress) instaluj wyłącznie w tym projekcie (`npx skills add ...` bez `-g`).
- **Weryfikacja na końcu fazy:** wykonuj jedną kompletną pętlę kontroli na granicy fazy zamiast przerywać pracę po pojedynczych plikach.
