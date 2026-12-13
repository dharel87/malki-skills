# START TUTAJ — Jak pracować z Obsidianem + AI (po ludzku)

## Czym w ogóle jest Obsidian?
Obsidian to **darmowa aplikacja do notatek, która otwiera zwykły folder ze zwykłymi plikami tekstowymi `.md` (Markdown) na Twoim dysku**.
Nie ma żadnej zamkniętej bazy danych ani przymusowej chmury — Twoje notatki to po prostu pliki tekstowe w folderze (nazywanym **Vault**, czyli skarbiec).

## Dlaczego Obsidian jest świetny do pracy z Claude Code, Antigravity i Codexem?
Agenty AI po zamknięciu czatu **zapominają**, co ustaliliście tydzień temu z klientem, jakich kolorów nie lubisz i dlaczego wybraliście dany hosting.
Ponieważ Vault Obsidiana to zwykły folder z plikami `.md` na Twoim komputerze:
1. **Ty** przeglądasz i edytujesz go wygodnie w Obsidianie (ładny podgląd, wyszukiwarka, powiązania między notatkami `[[link]]`).
2. **Każdy agent AI** (Claude Code, Antigravity, Codex) potrafi ten folder bezpośrednio przeczytać i dopisać do niego notatkę — bez płatnych wtyczek i bez tłumaczenia wszystkiego od zera.

## Jak zacząć w 3 minuty (Windows)
1. Pobierz darmowego Obsidiana ze strony `obsidian.md`.
2. Skopiuj cały folder `obsidian-vault` z `malki-skills/templates/` np. do `C:\Obsidian\Malki-Vault`.
3. W Obsidianie kliknij **Open folder as vault** i wskaż `C:\Obsidian\Malki-Vault`.
4. Dla każdego nowego klienta skopiuj `02-Klienci/_SZABLON-KLIENTA.md`, nazwij go np. `Opimal.md` i uzupełnij 5 kluczowych punktów.

## Jak używać tego codziennie z agentem AI?
- **Na starcie pracy nad projektem klienta** wpisz w czacie:
  > „Przeczytaj kartę klienta `C:\Obsidian\Malki-Vault\02-Klienci\Opimal.md` oraz `01-Standardy-Studia\Gust-i-Antywzorce.md` i na tej podstawie przygotuj `SPEC.md` oraz `DESIGN.md`.”
- **Po zakończeniu sesji** wpisz:
  > „Zapisz kluczowe decyzje z tej sesji do `03-Decyzje-i-Sesje/` w moim vaulcie oraz dopisz nowe uwagi o moim guście do `01-Standardy-Studia/Gust-i-Antywzorce.md`.”

I tyle! Dzięki temu Twoja wiedza firmowa rośnie w jednym miejscu i działa niezależnie od tego, czy dziś kodujesz w Claude, jutro w Antigravity, a pojutrze w Codexie.
