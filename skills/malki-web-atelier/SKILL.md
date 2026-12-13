---
name: malki-web-atelier
description: >-
  Architektura wizualna i system designu stron WWW oraz landingów w stylu Malki
  Design (archetypy Obsidian Tech Atelier, Organic Editorial i Monochrome
  Architectural Luxury). Używaj przy projektowaniu lub przebudowie stron WWW,
  landingów, sklepów i interfejsów webowych w React, Vite, Next.js i Tailwind
  CSS — dla zapewnienia tokenów semantycznych, braku AI slopu, mocnej konwersji
  i autorskiego interaktywnego widgetu dowodowego.
---

# Malki Web Atelier

Buduj strony internetowe, które wyglądają jak rzemieślnicze wdrożenie studia projektowego, a nie generyczny szablon AI.

## 1. Zanim napiszesz pierwszą linię kodu

1. **Przeczytaj kontekst projektu:** sprawdź `SPEC.md`, `PRODUCT.md` i `DESIGN.md` (jeśli istnieją). Brief klienta i istniejące tokeny marki wygrywają z domyślnymi szablonami.
2. **Wybierz tryb powierzchni (Surface Mode):**
   - **Persuade** *(landingi, strony firmowe, oferty)* — wyraźny punkt widzenia, mocny hero, realna fotografia lub dowód produktu, konkretne CTA.
   - **Experience** *(portfolio, showcase, realizacje 3D/scrollytelling)* — treść i artefakt na pierwszym planie, minimalny chrome.
   - **Operate** *(panele, kalkulatory, aplikacje SaaS)* — precyzja, skanowalność, spokój wizualny, zero zbędnych ozdobników.
3. **Wybierz 1 archetyp wizualny („Świat”)** i wczytaj TYLKO jego plik z `references/`:
   - **Obsidian Tech Atelier** *(agencje, AI, software, e-commerce tech — wzór `malkidesign.pl`)* → [references/world-obsidian-tech.md](references/world-obsidian-tech.md)
   - **Quiet Luxury Organic Editorial** *(wellness, usługi premium, butik, lifestyle — wzór `fusion.malkidesign.pl`)* → [references/world-organic-editorial.md](references/world-organic-editorial.md)
   - **Monochrome Architectural Luxury** *(architektura, meble na wymiar, produkcja CNC, B2B premium — wzór `opimal.pl`)* → [references/world-monochrome-luxury.md](references/world-monochrome-luxury.md)
4. Dla stron w języku polskim wczytaj wzorce sekcji i konwersji: [references/polish-conversion-patterns.md](references/polish-conversion-patterns.md).

## 2. Twarde reguły anty-slop i tokenów

- **Zawsze tokeny semantyczne:** definiuj paletę i typografię przez Tailwind v4 `@theme` lub zmienne CSS `:root` (`--surface-base`, `--surface-elevated`, `--ink-primary`, `--accent-primary`, `--border-hairline`). Unikaj rozsiewania surowych hexów w klasach arbitralnych.
- **Dyscyplina kolorów:**
  - ZAKAZ fioletowo-niebieskich / cyanowych gradientów „AI startup”.
  - ZAKAZ surowej czerni `#000000` i domyślnych szarości Tailwind `gray-*` — stosuj wyłącznie neutrale z podtonem (obsydian `#0A0A0C`/`#0B0C0E`, grafit `#141418`/`#1A1A1A`, alabaster `#F5F3EE`, len `#ECEAE4`, kamień `#57534E`, cynk/srebro).
  - Maksymalnie **1 główny kolor akcentu** (lub czysta monochromatyczność w stylu `opimal.pl`).
- **Otwarta siatka zamiast pudełek:** nie pakuj każdej sekcji w zagnieżdżone karty z obramowaniem i cieniem. Ramki `1px` i cienie zostawiaj dla warstw pływających (modale, dropdowny, toasty) oraz kart interaktywnych.
- **Hierarchia i typografia:**
  - H1 mocno skontrastowany (`leading-[1.01]`–`1.05`, `tracking-tight`, `text-wrap: balance`).
  - Fonty ładuj przez `<link rel="stylesheet">` z `display=swap` i `preconnect` (nie przez blokujący `@import` w `<style>`).
  - Na liczbach, licznikach, cenach i wymiarach zawsze wymuszaj `tabular-nums`.
- **Zakaz generycznych wypełniaczy:** żadnych losowych emoji w nagłówkach, żadnego `Lorem ipsum`, żadnych sztucznych kwadratowych kafelków z ikonką nad każdym tytułem.

## 3. Znak rozpoznawczy studia: Signature Interactive Proof Widget

Każda strona sprzedażowa lub wizerunkowa (tryb `Persuade` / `Experience`) musi zawierać **jeden autorski, użyteczny moduł interaktywny dopasowany do branży klienta**, który udowadnia kompetencje zamiast je tylko opisywać:
- *Produkcja / usługi na wymiar:* interaktywny kalkulator orientacyjny (zakres, metraż/suwak, standard wykończenia → żywy budżet + czas realizacji) lub przełącznik `Siatka CAD / Wizualizacja` + klikalne próbki materiałów.
- *Studio / klub / usługi stacjonarne:* interaktywna 4-etapowa ścieżka klienta (scrollytelling z zakładkami) + żywe filtrowanie oferty/grafiku/zespołu bez przeładowania strony.
- *Agencja / software / AI:* przełącznik `Makieta UX / Gotowa Strona`, selektor zakresu prac sprzężony z formularzem wyceny, filtrowalne case studies z twardymi metrykami.

## 4. Współpraca z innymi skillami

- **Animacje i mikrointerakcje:** deleguj do `malki-motion-craft` (a w projektach z zaawansowanym GSAP także do projektowego `greensock/gsap-skills`).
- **Wydajność React 19 i kompozycja komponentów:** w projektach React/Next.js współpracuj z `react-best-practices` i `composition-patterns` (z `vercel-labs/agent-skills`).
- **3D / WebGL:** wyłącznie gdy brief wymaga 3D — w projektach z `threejs-react-three-fiber` i `threejs-performance`.
- **WordPress / Elementor:** nie używaj tego skilla do generowania JSON-ów Elementora — przełącz się na `malki-wp-elementor` lub `WordPress/agent-skills`.

## 5. Definition of Done (weryfikuj RAZ na końcu)

Przed oddaniem efektu upewnij się (jednorazowo na końcu zadania), że:
- [ ] Wszystkie kolory i fonty pochodzą z semantycznych tokenów `@theme` / `:root` (zero surowego `#000000`, `gray-*` i fioletowych gradientów AI).
- [ ] Strona ma wyraźną hierarchię typograficzną (`H1`–`H3`, `text-wrap: balance`, `tabular-nums` na danych liczbowych) i przejrzysty navbar (`63–81px`, max 5–6 pozycji + 1 główne CTA).
- [ ] Zawiera co najmniej 1 realny, działający **Signature Interactive Proof Widget** dopasowany do branży.
- [ ] Zbudowany kod przechodzi build bez błędów TypeScript/CSS, a końcowy wygląd nadaje się do audytu w `malki-design-audit`.
