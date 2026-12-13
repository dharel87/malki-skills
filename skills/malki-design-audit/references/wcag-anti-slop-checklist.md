# Checklista WCAG 2.2 AA & Anti-Slop (Web + Mobile)

## 1. Wykrywacz „AI Slop” (do natychmiastowego wycięcia)
- [ ] Brak domyślnych fioletowo-niebieskich lub cyanowych gradientów w Hero i na przyciskach.
- [ ] Brak surowego `#000000` (tło) i domyślnego `gray-*` bez podtonu.
- [ ] Brak powtarzalnego schematu „karta z kwadratową ikonką na górze + tytuł + 3 linie tekstu” w każdej sekcji.
- [ ] Brak zagnieżdżonych kart w kartach (otwarta siatka i oddech zamiast nadmiaru ramek).
- [ ] Brak generycznych tekstów typu „Zrewolucjonizuj swój biznes z mocą AI” czy losowych emoji w nagłówkach.
- [ ] Maksymalnie 1 główny kolor akcentu (+ opcjonalny techniczny kolor statusu).

## 2. Dostępność WCAG 2.2 AA (minimum produkcyjne)
- [ ] Kontrast tekstu głównego `>= 4.5:1`, dużych nagłówków (`>= 24px` lub `18.66px bold`) i elementów UI `>= 3:1`.
- [ ] Wyraźny stan `:focus-visible` na każdym przycisku, linku, zakładce i polu formularza (nigdy `outline: none` bez zastępstwa).
- [ ] Poprawna hierarchia nagłówków (dokładnie jeden `<h1>` na stronę, brak przeskakiwania `h1 → h4`).
- [ ] Wszystkie pola formularza mają `<label>` (nie samo `placeholder`), komunikaty błędów powiązane z polem.
- [ ] Każdy obraz informacyjny ma sensowny `alt`; obrazy dekoracyjne mają `alt=""` i `aria-hidden="true"`.
- [ ] Wszystkie przyciski ikonowe mają `aria-label`.
- [ ] Respektowany `@media (prefers-reduced-motion: reduce)`.

## 3. Polski stres-test layoutu (`break-ui`)
- [ ] Nawigacja nie łamie się na dwie linie przy szerokości `1024px–1280px`.
- [ ] Przyciski CTA i karty cennika mieszczą polskie etykiety bez ucinania i bez poziomego scrolla na `360–390px`.
- [ ] Wszystkie liczby, kwoty i liczniki używają `tabular-nums`, a nagłówki `text-wrap: balance`.
