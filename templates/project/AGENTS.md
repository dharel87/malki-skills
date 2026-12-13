# AGENTS.md — Zasady projektu (Antigravity + Codex + Claude Code)

Ten plik jest wspólnym źródłem prawdy dla wszystkich agentów pracujących na tym repozytorium.
Przed rozpoczęciem większego zadania przeczytaj `SPEC.md`, `PRODUCT.md` i `DESIGN.md`.

## 1. Architektura UI i Motion (Zero konfliktów)
- **Layout i anty-slop (`malki-web-atelier`):** zero fioletowo-niebieskich gradientów AI, zero surowego `#000000` i `gray-*` (używaj neutrali z podtonem i tokenów `@theme` / `:root`), max 1 główny kolor akcentu, otwarta siatka zamiast zagnieżdżonych kart.
- **Mikrointerakcje (`malki-motion-craft`):** szybkie przejścia (`150–250ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) i `active:scale-[0.97]` WYŁĄCZNIE dla interaktywnych kontrolek UI; `tabular-nums` na liczbach; `text-wrap: balance` na nagłówkach; `@media (hover: hover)`.
- **Izolacja GSAP + Tailwind (KRYTYCZNE):** NIGDY nie dawaj klas Tailwinda `transition-all` ani `transition-transform` na elementach animowanych przez GSAP / `ScrollTrigger`. Zamykaj GSAP w `useGSAP({ scope })` i animuj tylko `transform`/`opacity`. Kinowe wejścia (`0.6s–1.2s` / `scrub`) są wyłączone spod limitu `250ms`.

## 2. Jakość, kod i oszczędność tokenów
- **Minimalizm (Ponytail):** zero zbędnego boilerplate'u i abstrakcji na zapas, przy pełnym zachowaniu typów TypeScript, walidacji Zod i bezpieczeństwa.
- **Weryfikacja RAZ na końcu:** nie powtarzaj ciężkich audytów po każdym pliku — zrealizuj etap i wykonaj jedną końcową kontrolę według Definition of Done (`malki-design-audit` + `malki-ship-ready`).
- **Playwright CLI zamiast MCP:** do sprawdzenia RWD uruchamiaj lekki skrypt `rwd-check.mjs` zamiast ładować całe drzewo DOM przez MCP.

## 3. Higiena skilli projektowych
- Nie instaluj wszystkich zewnętrznych skilli globalnie (`-g`). Doinstalowuj projektowo tylko to, czego wymaga ten konkretny typ projektu:
  - Strony kreatywne / 3D: `greensock/gsap-skills`, `cloudai-x/threejs-skills` (`threejs-react-three-fiber`, `threejs-asset-pipeline`, `threejs-performance`).
  - React / SaaS: `vercel-labs/agent-skills` (`react-best-practices`, `composition-patterns`), `supabase/agent-skills` (`supabase`, `supabase-postgres-best-practices`).
  - Mobile: `expo/skills` + `vercel-labs/agent-skills` (`react-native-skills`) lub `flutter/agent-plugins`.
  - WordPress: `malki-wp-elementor` (Elementor Pro) + `WordPress/agent-skills` (Gutenberg/motywy/wtyczki).
