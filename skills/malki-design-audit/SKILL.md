---
name: malki-design-audit
description: >-
  Audyt wizualny, krytyka UX, odchudzanie UI (distill), stres-test długich
  polskich tekstów (break-ui), sprawdzanie RWD przez lekki Playwright CLI
  (zamiast ciężkiego MCP) oraz utrwalanie gustu w DESIGN.md (learn-taste).
  Używaj po zbudowaniu strony lub ekranu aplikacji, przed oddaniem projektu
  klientowi albo gdy istniejący interfejs wygląda generycznie lub ma błędy RWD.
---

# Malki Design Audit

Wykonuj **jednorazowy, konkretny przegląd na końcu etapu** (nigdy nie marnuj tokenów na sprawdzanie po każdym drobnym pliku).

## Tryby działania (wybierz ten, o który prosi użytkownik)

1. **`critique` — Krytyka UX i wizualna:** oceń ekran pod kątem hierarchii, kontrastu, gęstości i „AI slopu”. Wypisz wyniki w jednej zwartej tabeli z priorytetami `P0` (blokujące) → `P3` (szlif):
   ```markdown
   | Priorytet | Element | Przed (problem) | Po (konkretna zmiana) | Dlaczego |
   ```
2. **`distill` — Odchudzanie UI:** usuń zbędne zagnieżdżone karty, powtarzające się ramki, ozdobniki, zdublowane badge i za długie akapity. Zachowaj tylko to, co pomaga użytkownikowi podjąć decyzję lub wykonać zadanie.
3. **`harden` / `break-ui` — Stres-test na realnych danych (PL):**
   - przetestuj długie polskie nazwy i etykiety (+30% długości względem EN), puste stany, brak zdjęcia, ogromne liczby (`1 240 500 PLN`), ekrany `360–390px` oraz nawigację samą klawiaturą (`Tab` / `focus-visible`).
   - sprawdź checklistę dostępności i anty-slopu: [references/wcag-anti-slop-checklist.md](references/wcag-anti-slop-checklist.md).
4. **`rwd` — Lekka weryfikacja w przeglądarce (Playwright CLI, NIE MCP):**
   - Uruchom skrypt z tego skilla na działającym serwerze (np. `http://localhost:5173`):
     ```bash
     node <sciezka-skilla>/scripts/rwd-check.mjs http://localhost:5173 --out ./tmp-rwd
     ```
   - Skrypt sprawdza `1440`, `1024`, `768` i `390` px: wykrywa poziomy overflow (`scrollWidth > innerWidth`), błędy konsoli/JS, zepsute obrazy i zapisuje czyste screenshoty bez zapychania kontekstu drzewem DOM.
   - Zastosuj poprawki zbiorczo po jednym przebiegu i uruchom skrypt drugi raz tylko dla potwierdzenia.
5. **`polish` — Końcowy szlif:** wyrównaj rytm odstępów, `tabular-nums`, `text-wrap: balance`, koncentryczne radiusy, stany `:hover` / `:focus-visible` / `:active`, polskie twarde spacje przy sierotkach w nagłówkach.
6. **`learn-taste` — Zapisz gust użytkownika:** przeanalizuj poprawki wprowadzone przez użytkownika w tej sesji i dopisz zwięzłe, bezpowtórzeniowe reguły do sekcji `## Reguły gustu (Learn-Taste)` w `DESIGN.md` projektu (oraz opcjonalnie zasugeruj wpis do vaultu Obsidian `01-Standardy-Studia/Gust-i-Antywzorce.md`).

## Definition of Done (weryfikuj RAZ na końcu)

- [ ] Wszystkie błędy `P0` i `P1` (overflow na `390px`, zepsute obrazy, kontrast < 4.5:1, błędy konsoli) zostały usunięte.
- [ ] Brak sztucznych „tells” AI (fioletowy gradient, losowe emoji, surowe `#000000`, `transition: all`).
- [ ] Raport zmian przedstawiono czytelnie (tabela `Przed | Po | Dlaczego`), a ewentualne preferencje użytkownika utrwalono w `DESIGN.md`.
