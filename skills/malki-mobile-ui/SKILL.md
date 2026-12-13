---
name: malki-mobile-ui
description: >-
  Projektowanie i budowa dopracowanych interfejsów aplikacji mobilnych na iOS i
  Androida z priorytetem dla React Native / Expo oraz Fluttera (oraz wsparciem
  dla wytycznych natywnych Apple HIG / SwiftUI i Material 3 / Jetpack Compose).
  Używaj przy tworzeniu ekranów, nawigacji, formularzy, list, kart, dark/light
  mode i przygotowywaniu aplikacji mobilnych do App Store i Google Play.
---

# Malki Mobile UI

Twórz aplikacje mobilne, które mają klasę wizualną studia projektowego (spójna hierarchia, zero „AI slopu”), ale **w dotyku i nawigacji zachowują się w 100% natywnie** dla iOS i Androida.

## 1. Domyślny wybór technologii (Progressive Disclosure)

Sprawdź `PRODUCT.md` lub pliki projektu (`package.json`, `pubspec.yaml`, `*.xcodeproj`, `build.gradle.kts`) i wczytaj **TYLKO** odpowiedni przewodnik:

1. **React Native / Expo *(domyślny priorytet #1)*** → [references/react-native-expo.md](references/react-native-expo.md)
2. **Flutter *(domyślny priorytet #2)*** → [references/flutter-ui-craft.md](references/flutter-ui-craft.md)
3. **Wytyczne iOS / Apple HIG (+ natywny SwiftUI)** → [references/ios-hig-swiftui.md](references/ios-hig-swiftui.md)
4. **Wytyczne Android / Material Design 3 (+ natywny Compose)** → [references/android-m3-compose.md](references/android-m3-compose.md)
5. **Publikacja w App Store i Google Play** → [references/store-readiness.md](references/store-readiness.md)

## 2. Uniwersalne prawa ergonomii mobilnej (iOS + Android)

- **Strefa kciuka (Thumb Zone):** główne akcje (CTA, tab bar, główny przycisk zapisu, zamknięcie arkusza) umieszczaj w dolnej 1/3 ekranu. Górny pasek zostawiaj na nawigację wstecz, tytuł i drugorzędne akcje.
- **Minimalne cele dotykowe:** co najmniej **`44 × 44 pt` na iOS** i **`48 × 48 dp` na Androidzie** (używaj `hitSlop` / rozszerzonego paddingu dla małych ikon, min. `8px` odstępu między sąsiednimi przyciskami).
- **Safe Areas i Edge-to-Edge:** zawsze respektuj notch, Dynamic Island, pasek gestów (Home Indicator), klawiaturę (`KeyboardAvoidingView` / `viewInsets.bottom`) i androidowy gest cofania z krawędzi.
- **Jedno źródło tokenów:** żadnego wpisywania hexów „z palca” w komponentach. Definiuj semantyczne tokeny kolorów obsługujące **Light Mode i Dark Mode** (unikaj czystego `#000000` na kartach w dark mode — buduj głębię przez powierzchnie `#0A0A0C` → `#141418` → `#1E1E24`, a nie przez mocne cienie).
- **Pełen komplet stanów każdego ekranu:** żaden ekran pobierający dane nie jest skończony bez 4 stanów:
  1. *Loading* (lekki skeleton dopasowany kształtem do treści, nie sam kręcący się spinner na środku),
  2. *Empty* (jasny komunikat + konkretne CTA co zrobić dalej),
  3. *Error* (ludzki komunikat + przycisk „Spróbuj ponownie” bez utraty wpisanych danych),
  4. *Content* (odporny na długie polskie nazwy, brak awatara, duże liczby z `tabular-nums` i powiększoną czcionkę systemową).
- **Zero webowych protez:** brak stanów hover jako jedynej wskazówki, brak zbyt gęstych tabel wielokolumnowych (zamieniaj na listy kart z czytelną hierarchią 2–3 linii), brak niestandardowych pasków ładowania blokujących cały ekran.

## 3. Spójność z ekosystemem `malki-skills`

- **Animacje i gesty mobilne:** wczytaj `malki-motion-craft` → `references/mobile-motion.md`.
- **Projektowe skille z GitHuba (instaluj lokalnie tylko w projektach mobile):**
  - W projektach RN/Expo: `npx skills add expo/skills` oraz `npx skills add vercel-labs/agent-skills --skill react-native-skills`.
  - W projektach Flutter: `npx skills add flutter/agent-plugins`.
- **Screenshoty do App Store:** przy publikacji korzystaj z `ParthJadhav/app-store-screenshots` + [references/store-readiness.md](references/store-readiness.md).

## 4. Definition of Done (weryfikuj RAZ na końcu)

- [ ] Wszystkie cele dotykowe spełniają `>= 44pt` (iOS) / `>= 48dp` (Android) i respektują Safe Areas oraz klawiaturę.
- [ ] Każdy ekran z danymi ma obsłużone stany: `loading`, `empty`, `error`, `content` (w tym długie polskie etykiety i skalowanie czcionki).
- [ ] Nawigacja używa natywnych prymitywów (native-stack, natywne taby, bottom sheet z gestem zamknięcia), a animacje/gesty nie blokują wątku JS.
- [ ] Kolory pochodzą z semantycznego motywu wspierającego Light i Dark Mode.
