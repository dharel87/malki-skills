# Checklista publikacji: App Store & Google Play

Sprawdź przed wypuszczeniem wersji produkcyjnej aplikacji mobilnej:

## Zasoby wizualne i spójność
- [ ] **Ikona aplikacji:** pełne wypełnienie (bez przezroczystości na iOS), na Androidzie poprawna **Adaptive Icon** (osobna warstwa foreground + background + wariant monochrome).
- [ ] **Splash screen:** lekki, bez migotania przy przejściu do pierwszego ekranu (ten sam kolor tła w Light i Dark mode).
- [ ] **Screenshoty do sklepów:** pokazują realne, spójne dane (bez `Lorem ipsum` ani testowych kont typu `asdf`), wyraźne hasło korzyści na górze; na iOS świetnie uzupełnia je Twój skill `ParthJadhav/app-store-screenshots`.

## Zgodność z regulaminami sklepów (najczęstsze powody odrzuceń)
- [ ] **Usuwanie konta (wymóg Apple & Google):** jeśli aplikacja pozwala założyć konto, musi mieć prostą opcję jego usunięcia bezpośrednio w aplikacji.
- [ ] **Prywatność i RODO:** link do Polityki Prywatności w aplikacji i w metadanych sklepu; jasne opisy powodów uprawnień (`NSCameraUsageDescription`, lokalizacja, powiadomienia) — proś o uprawnienie dopiero w momencie kontekstowym, nigdy „na dzień dobry” przy starcie.
- [ ] **Płatności:** treści cyfrowe wewnątrz aplikacji idą przez In-App Purchase / Google Play Billing (np. RevenueCat), nie przez zewnętrzny link do BLIK/Stripe.
- [ ] **Konto demo dla recenzenta:** przygotowane dane logowania testowego, jeśli aplikacja wymaga konta.
