---
name: malki-start
description: "Router procesu Malki Design: wskazuje właściwy skill dla obecnej fazy projektu (Web, Mobile, WordPress) oraz pomaga podjąć decyzję na granicy fazy."
disable-model-invocation: true
---

# Malki Start (Router)

Jeden punkt wejścia do całego pakietu `malki-skills`. Wyznacz obecną fazę projektu, wskaż dokładny skill do uruchomienia i zatrzymaj się — użytkownik albo od razu przechodzi do kolejnego kroku, albo decyduje na **granicy fazy**.

## Główny przepływ (Web: React / Vite / Next.js)

1. **Brief i 3 warianty (`malki-web-atelier`):** wywiad do `SPEC.md` + `DESIGN.md`, a potem obowiązkowy **prototyp 3 strukturalnie różnych wariantów** (`?variant=A|B|C`) przed kodowaniem docelowej strony.
2. **Budowa strony (`malki-web-atelier` + `malki-motion-craft`):** wdrożenie wybranego wariantu na tokenach `@theme`/`:root`, z *Signature Interactive Proof Widget* i dwiema izolowanymi warstwami ruchu (mikrointerakcje UI + GSAP/Lenis).
3. **Audyt i szlif (`malki-design-audit`):** jednorazowy przegląd na końcu (`critique`, `distill`, `harden`, lekki `rwd-check.mjs` przez Playwright CLI, `polish`, `learn-taste`).
4. **Produkcja i publikacja (`malki-ship-ready`):** minimalizm kodu, bezpieczeństwo/RODO, SEO + GEO (`llms.txt`, JSON-LD) oraz deploy (hosting współdzielony `.htaccess` lub Vercel/Supabase).

## Pozostałe ścieżki (wybierz tylko właściwą)

- **Aplikacja mobilna (Expo / Flutter / iOS / Android):** `malki-mobile-ui` → `malki-motion-craft` → `malki-design-audit` → `malki-ship-ready`.
- **WordPress + Elementor Pro:** `malki-wp-elementor` *(biblioteka 30+ przepisów i 90+ szablonów JSON/Kit)* → `malki-design-audit` → `malki-ship-ready`. Dla natywnych bloków Gutenberga doinstaluj projektowo `WordPress/agent-skills`.

## Decyzja na granicy fazy

Gdy kończysz jedną fazę (np. prototypowanie → budowa, budowa → audyt), sprawdź [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) i wybierz w kolejności pierwszy pasujący ruch: **Kontynuuj** → **`/clear`** → **Handoff** → **Subagent** → **`/compact`**.

## Kryterium ukończenia

Odpowiedź zawiera: (1) wskazanie aktualnej fazy, (2) dokładnie jeden następny skill i (3) rekomendowany ruch na granicy fazy, jeśli właśnie kończymy etap.
