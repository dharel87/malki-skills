# Flutter — Wzorce UI/UX (Priorytet #2)

## 1. System motywów i tokeny (`ThemeData` + `ThemeExtension`)

- **Nigdy nie rozrzucaj kolorów `Colors.grey[...]` w widgetach.** Twórz `ColorScheme.fromSeed` lub ręcznie zestrojony `ColorScheme` (Light + Dark) z `useMaterial3: true` oraz własne `ThemeExtension<AppTokens>` dla dodatkowych powierzchni, odstępów i radiusów.
- **Typografia:** konfiguruj `TextTheme` raz w `ThemeData` (np. `Plus Jakarta Sans` + `JetBrains Mono` przez `google_fonts` lub lokalne fonty w `assets/fonts/` dla szybszego startu offline). Liczby i ceny zawsze z `fontFeatures: [FontFeature.tabularFigures()]`.

## 2. Adaptacyjny UI (iOS vs Android bez „plastikowego” efektu)

- Korzystaj z konstruktorów `.adaptive()` tam, gdzie Flutter daje natywny feeling: `Switch.adaptive`, `CircularProgressIndicator.adaptive`, `Slider.adaptive`, `AlertDialog.adaptive`.
- **Nawigacja:** `go_router` z zachowaniem stanu zakładek (`StatefulShellRoute.indexedStack`). Na iOS pilnuj gestu powrotu z krawędzi (`CupertinoPage`) i stylu paska, na Androidzie włącz `PredictiveBackPageTransitionsBuilder`.
- **Safe Areas i Edge-to-Edge:** konfiguruj `SystemChrome.setEnabledSystemUIMode(SystemUiMode.edgeToEdge)` z przezroczystymi paskami systemowymi (`SystemUiOverlayStyle`) oraz `SafeArea` na poziomie treści (nie tła!).
- **Responsywność:** używaj `LayoutBuilder` i `MediaQuery.sizeOf(context)` (zamiast `MediaQuery.of(context)`, który powoduje zbędne przebudowy przy zmianie klawiatury!).

## 3. Wydajność i czystość drzewa widgetów

- Wyodrębniaj wielokrotnie używane sekcje jako osobne klasy `StatelessWidget` z `const` konstruktorem (nie funkcje zwracające `Widget`).
- Długie listy zawsze przez `ListView.builder` / `SliverList.builder` w `CustomScrollView` (slivery dają płynny efekt zwijającego się nagłówka `SliverAppBar`).
- Obrazy sieciowe z cache i placeholderem (`cached_network_image` + `memCacheWidth` dobrany do rozmiaru karty).
- Testuj UI przy `textScaler: TextScaler.linear(1.3)` — układy muszą się zawijać bez `RenderFlex overflowed`.
