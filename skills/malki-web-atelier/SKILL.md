---
name: malki-web-atelier
description: >-
  Projektuje i buduje strony WWW, landingi i interfejsy webowe w stylu Malki
  Design (archetypy Obsidian Tech, Organic Editorial, Monochrome Luxury) z
  obowiązkowym etapem prototypowania 3 strukturalnie różnych wariantów przed
  finalnym kodem. Używaj przy tworzeniu nowej strony, przebudowie istniejącej
  witryny lub projektowaniu kluczowych sekcji w React, Vite, Next.js i Tailwind
  CSS.
---

# Malki Web Atelier

Buduj strony WWW w rzemieślniczej jakości studia: najpierw krótki brief, potem **zawsze prototyp 3 strukturalnie różnych wariantów**, a dopiero po wyborze kierunku — czysty kod produkcyjny.

## Krok 1: Kontekst, tryb i archetyp

1. Przeczytaj istniejące pliki projektu: `SPEC.md`, `PRODUCT.md`, `DESIGN.md` (oraz kartę klienta w Obsidianie, jeśli wskazana). Brief klienta ma pierwszeństwo przed domyślnym szablonem.
2. Jeśli brakuje `SPEC.md` lub kluczowych decyzji (odbiorca, 1 główne CTA, archetyp, branżowy *Proof Widget*), przeprowadź zwięzły wywiad — **1 pytanie / decyzja naraz z rekomendacją domyślną** — i zapisz ustalenia w `SPEC.md` oraz `DESIGN.md`.
3. Dobierz tryb powierzchni (**Persuade** dla ofert/landingów, **Experience** dla portfolio/3D, **Operate** dla aplikacji/SaaS) i wczytaj **tylko jeden** wybrany archetyp:
   - **Obsidian Tech Atelier** (`malkidesign.pl`) → [references/world-obsidian-tech.md](references/world-obsidian-tech.md)
   - **Quiet Luxury Organic Editorial** (`fusion.malkidesign.pl`) → [references/world-organic-editorial.md](references/world-organic-editorial.md)
   - **Monochrome Architectural Luxury** (`opimal.pl`) → [references/world-monochrome-luxury.md](references/world-monochrome-luxury.md)
4. Dla stron po polsku wczytaj [references/polish-conversion-patterns.md](references/polish-conversion-patterns.md).

**Kryterium ukończenia kroku 1:** zapisany `SPEC.md` + `DESIGN.md` z wybranym trybem, archetypem i pomysłem na *Signature Interactive Proof Widget*.

## Krok 2: Obowiązkowy prototyp 3 wariantów (zawsze przed budową nowej strony)

Zanim napiszesz finalną stronę, wczytaj i wykonaj [UI-PROTOTYPE.md](UI-PROTOTYPE.md):
- Wygeneruj **3 strukturalnie różne warianty** kluczowego widoku (Hero + pierwszy ekran + nawigacja) przełączane przez `?variant=A|B|C` z dolnym paskiem przełącznika (klawisze `←` / `→`, ukrytym w buildzie produkcyjnym).
- Oddaj podgląd użytkownikowi do wyboru (np. *„biorę układ B z hero z C”*).

**Kryterium ukończenia kroku 2:** działają 3 strukturalnie różne warianty na jednej trasie, a użytkownik jawnie zatwierdził zwycięski kierunek (lub połączył elementy).

## Krok 3: Budowa produkcyjna

Po zatwierdzeniu wariantu posprzątaj przełącznik prototypu i zbuduj kompletną stronę w oparciu o:
- **Semantyczne tokeny:** cała paleta i typografia zdefiniowane w Tailwind v4 `@theme` lub `:root` (`--surface-base`, `--surface-elevated`, `--ink-primary`, `--accent-primary`, `--border-hairline`), z neutralami o wyraźnym podtonie (obsydian, grafit, alabaster, len, kamień) i najwyżej jednym głównym akcentem.
- **Otwarta siatka i hierarchia:** sekcje treściowe oparte na oddechu i rytmie typografii (`H1` ze zwartym `leading-[1.01–1.05]` i `text-wrap: balance`, `tabular-nums` na liczbach, fonty przez `<link>` z `display=swap`); ramki `1px` i cienie przeznaczone dla warstw pływających i kart interaktywnych.
- **Realna treść i *Signature Interactive Proof Widget*:** konkretne polskie nagłówki i dane liczbowe + co najmniej jeden działający moduł dowodowy dopasowany do branży (kalkulator PLN, przełącznik `CAD / LED`, próbki materiałów, żywe filtry grafiku/realizacji lub przełącznik `Makieta UX / Gotowa Strona`).
- **Ruch i mikrointerakcje:** zastosuj skill `malki-motion-craft` (w projektach z zaawansowanym GSAP także projektowy `greensock/gsap-skills`, w 3D — `threejs-react-three-fiber` i `threejs-performance`).

**Kryterium ukończenia kroku 3:** zwycięski wariant wdrożony jako czysty kod produkcyjny z tokenami `@theme`/`:root`, działającym *Proof Widgetem*, bez pozostałości przełącznika prototypu i z czystym buildem.

## Krok 4: Przekazanie do audytu i produkcji

Po zamknięciu budowy wskaż granicę fazy i przejdź do `malki-design-audit` (jednorazowy audyt + lekki `rwd-check.mjs`), a następnie `malki-ship-ready` (SEO, GEO `llms.txt`, RODO, deploy).
