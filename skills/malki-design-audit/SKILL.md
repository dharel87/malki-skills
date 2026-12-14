---
name: malki-design-audit
description: >-
  Jednorazowy audyt końcowy UI/UX: krytyka z priorytetami P0–P3 (critique),
  odchudzanie interfejsu (distill), stres-test polskich tekstów (harden /
  break-ui), lekki test RWD przez Playwright CLI (rwd-check.mjs), szlif
  (polish) oraz zapisywanie gustu użytkownika do DESIGN.md (learn-taste). Używaj
  na końcu etapu budowy strony lub ekranu aplikacji.
---

# Malki Design Audit

Wykonuj **jedną, kompletną pętlę kontroli na końcu etapu** — najpierw zbierz wszystkie odkrycia, potem wdróż poprawki zbiorczo.

## Wybierz tryb (lub uruchom pełną sekwencję przed oddaniem)

1. **`critique` — Krytyka UX i wizualna:** oceń ekran pod kątem hierarchii, kontrastu, gęstości i spójności z `DESIGN.md` oraz [references/wcag-anti-slop-checklist.md](references/wcag-anti-slop-checklist.md). Przedstaw wyniki w jednej tabeli z priorytetami `P0` (blokujące) → `P3` (szlif):
   ```markdown
   | Priorytet | Element | Przed | Po | Dlaczego |
   ```
2. **`distill` — Odchudzanie układu:** uprość sekcje do otwartej siatki, pozostawiając tylko elementy wspierające decyzję lub akcję użytkownika.
3. **`harden` / `break-ui` — Stres-test (PL):** sprawdź odporność układu na długie polskie etykiety (+30% względem EN), puste stany, brak zdjęcia, duże kwoty (`1 240 500 PLN`), ekrany `360–390px` oraz pełną obsługę klawiaturą (`Tab` / `:focus-visible`).
4. **`rwd` — Lekka weryfikacja Playwright CLI:** uruchom skrypt na działającym adresie (np. `http://localhost:5173`):
   ```bash
   node <sciezka-skilla>/scripts/rwd-check.mjs http://localhost:5173 --out ./tmp-rwd
   ```
   Skrypt sprawdza `1440`, `1024`, `768` i `390` px (overflow, zepsute obrazy, błędy konsoli/JS, screenshoty) bez obciążania kontekstu drzewem DOM. Popraw wszystko w jednej paczce i uruchom raz ponownie dla potwierdzenia.
5. **`polish` — Końcowy szlif:** wyrównaj rytm odstępów, `tabular-nums`, `text-wrap: balance`, koncentryczne zaokrąglenia, stany `:hover` / `:focus-visible` / `:active` oraz polskie twarde spacje (`\u00A0`) przy sierotkach w nagłówkach.
6. **`learn-taste` — Utrwalenie gustu:** zbierz poprawki wprowadzone przez użytkownika w tej sesji i dopisz zwięzłe, bezpowtórzeniowe reguły do sekcji `## Reguły gustu (Learn-Taste)` w `DESIGN.md` (a dla reguł ogólnych zaproponuj wpis do `01-Standardy-Studia/Gust-i-Antywzorce.md` w Obsidianie).

## Kryterium ukończenia

Wszystkie błędy `P0` i `P1` są usunięte, `rwd-check.mjs` zwraca `overflow: 0px` i `0` błędów na wszystkich 4 szerokościach (dla Web), raport zmian podano w tabeli `Przed | Po | Dlaczego`, a nowe preferencje użytkownika trafiły do `DESIGN.md`.
