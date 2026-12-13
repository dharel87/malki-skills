# Android Material Design 3 (+ opcjonalny Jetpack Compose)

Stosuj te zasady zarówno w aplikacjach React Native/Expo i Flutter uruchamianych na Androidzie, jak i w natywnym Jetpack Compose.

## Kluczowe konwencje Material 3 & M3 Expressive

- **Siatka 8dp i dotyk:** marginesy i odstępy oparte na wielokrotności `4dp / 8dp`; każdy element klikalny ma co najmniej `48 × 48 dp` pola dotyku.
- **Edge-to-Edge obowiązkowo:** treść (listy, obrazy) wpływa pod przezroczysty pasek statusu i pasek nawigacji gestów, a interaktywne elementy dostają padding z `WindowInsets` (`statusBars`, `navigationBars`, `ime`).
- **Predictive Back:** nie przechwytuj bez potrzeby systemowego gestu cofania z krawędzi — pozwól Androidowi płynnie podglądać poprzedni ekran.
- **Powierzchnie tonalne zamiast ciężkich ramek:** buduj hierarchię poziomami powierzchni (`surface`, `surfaceContainerLow`, `surfaceContainer`, `surfaceContainerHigh`) zamiast rysowania grubych obramowań wokół każdej karty.
- **Komponenty i nawigacja:** `NavigationBar` (3–5 celów na dole) na telefonach, automatyczne przejście w `NavigationRail` na tabletach/składakach; główna akcja ekranu jako `FAB` / `ExtendedFAB` lub wyraźny dolny przycisk.
- **Przy natywnym Compose:** jednokierunkowy przepływ stanu (UDF), stabilne klasy danych, `LazyColumn` z jawnym `key = { it.id }`, unikanie alokacji obiektów wewnątrz rekompozycji.
