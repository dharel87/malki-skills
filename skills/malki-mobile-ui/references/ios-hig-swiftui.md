# Apple HIG & iOS (+ opcjonalny SwiftUI)

Stosuj te zasady zarówno w aplikacjach React Native/Expo i Flutter uruchamianych na iOS, jak i w natywnym SwiftUI.

## Kluczowe konwencje Apple HIG

- **Nawigacja:** płaski `TabView` / dolny pasek z max 4–5 zakładkami dla głównych sekcji; wejście głębiej zawsze przez `NavigationStack` z natywnym gestem powrotu z lewej krawędzi. Nie ukrywaj głównej nawigacji w „hamburger menu” na iOS.
- **Typografia i Dynamic Type:** preferuj SF Pro (lub dobrze zestrojony font systemowy/markowy) ze skalą semantyczną (`Large Title 34pt`, `Title 28pt`, `Headline 17pt semibold`, `Body 17pt`, `Footnote 13pt`, `Caption 12pt`). Zawsze wspieraj powiększanie tekstu systemowego.
- **Karty i głębia (w tym iOS Liquid Glass):** w nowoczesnym iOS elementy pływające (paski narzędzi, pigułki tab baru, sheety) korzystają z subtelnej przezroczystości, rozmycia i koncentrycznych zaokrągleń dopasowanych do narożników ekranu. Nie mieszaj ciężkich cieni Material z iOS-owymi kartami.
- **Arkusze (Sheets) i akcje:** preferuj arkusze wysuwane od dołu (`presentationDetents([.medium, .large])`) z uchwytem (grabber) zamiast pełnoekranowych modali blokujących kontekst.
- **Przy natywnym SwiftUI:** używaj `@Observable` (iOS 17+), unikaj zbędnych przeliczeń w `body`, stosuj `LazyVStack` / `List` dla dużych zbiorów oraz SF Symbols z `symbolEffect` w umiarze.
