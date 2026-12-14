---
name: malki-mobile-ui
description: >-
  Projektuje i buduje ekrany aplikacji mobilnych iOS i Android z priorytetem dla
  React Native / Expo oraz Fluttera (oraz wsparciem Apple HIG / SwiftUI i
  Material 3 / Jetpack Compose). Używaj przy tworzeniu ekranów, nawigacji,
  formularzy, list, motywów Light/Dark oraz przygotowaniu do App Store i Google
  Play.
---

# Malki Mobile UI

Twórz aplikacje mobilne łączące spójną estetykę studia z natywną ergonomią iOS i Androida.

## Krok 1: Rozpoznaj stack i wczytaj właściwy przewodnik

Sprawdź `PRODUCT.md` oraz pliki projektu (`package.json`, `pubspec.yaml`, `*.xcodeproj`, `build.gradle.kts`) i wczytaj **tylko** pasujące gałęzie:
- **React Native / Expo *(priorytet #1)*** → [references/react-native-expo.md](references/react-native-expo.md) *(projektowo uzupełnij `expo/skills` i `react-native-skills`)*
- **Flutter *(priorytet #2)*** → [references/flutter-ui-craft.md](references/flutter-ui-craft.md) *(projektowo uzupełnij `flutter/agent-plugins`)*
- **Konwencje iOS / Apple HIG (+ SwiftUI)** → [references/ios-hig-swiftui.md](references/ios-hig-swiftui.md)
- **Konwencje Android / Material 3 (+ Compose)** → [references/android-m3-compose.md](references/android-m3-compose.md)
- **Publikacja w App Store i Google Play** → [references/store-readiness.md](references/store-readiness.md)

## Krok 2: Zbuduj ekran według praw ergonomii mobilnej

- **Strefa kciuka i dotyk:** główne akcje (CTA, tab bar, potwierdzenie) umieszczaj w dolnej 1/3 ekranu; każdy element klikalny ma co najmniej **`44 × 44 pt` (iOS)** / **`48 × 48 dp` (Android)** z min. `8px` odstępu.
- **Safe Areas i klawiatura:** respektuj Dynamic Island, Home Indicator, edge-to-edge insets oraz podnoszenie widoku nad klawiaturą.
- **Semantyczne tokeny Light + Dark Mode:** wszystkie kolory pobieraj z jednego motywu (w dark mode buduj głębię przez warstwy powierzchni `#0A0A0C → #141418 → #1E1E24`).
- **4 obowiązkowe stany ekranu z danymi:** *Loading* (skeleton dopasowany kształtem), *Empty* (jasny komunikat + CTA), *Error* (komunikat + ponów bez utraty danych) i *Content* (odporny na długie polskie etykiety, `tabular-nums` i powiększoną czcionkę systemową).
- **Ruch i gesty:** deleguj do `malki-motion-craft` → `references/mobile-motion.md`.

## Kryterium ukończenia

Każdy ekran spełnia minimalne cele dotykowe (`44pt`/`48dp`), obsługuje Safe Areas i klawiaturę, używa natywnej nawigacji oraz zawiera komplet 4 stanów (*loading*, *empty*, *error*, *content*) w Light i Dark Mode.
