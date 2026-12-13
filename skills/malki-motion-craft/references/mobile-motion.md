# Mobilny Motion & Gesty (React Native / Expo + Flutter)

Ruch na telefonie nie służy do „ozdabiania” — ma dawać fizyczne poczucie responsywności (60/120 fps) i zachowywać się zgodnie z oczekiwaniami iOS i Androida.

## 1. React Native / Expo (Priorytet #1)

- **Wszystko poza wątkiem JS:** używaj `react-native-reanimated` (worklety na wątku UI) i `react-native-gesture-handler`. Nigdy nie napędzaj gestu drag/swipe przez React `useState` ani stary `Animated` z `useNativeDriver: false`.
- **Śledzenie palca 1:1:** bottom sheety, karty do przesunięcia i powrót gestem muszą podążać za palcem bez opóźnienia, przenosić prędkość (`velocity`) po puszczeniu i dać się **złapać w połowie animacji**.
- **Fizyka sprężysta zamiast sztywnych ms:**
  - Kontrolki / karty: `withSpring(target, { damping: 20, stiffness: 280, mass: 0.8 })` — szybkie, zwarte, bez gumowego podskakiwania.
  - Szybkie przejścia opacity/koloru: `withTiming(target, { duration: 180, easing: Easing.out(Easing.cubic) })`.
- **Haptics z umiarem (`expo-haptics`):**
  - Lekki `Selection` przy zmianie zakładki/filtra lub kroku suwaka.
  - `ImpactLight` przy zatwierdzeniu ważnej akcji, `NotificationSuccess` / `Error` po zakończeniu operacji sieciowej.
  - Nigdy nie wibruj przy zwykłym przewijaniu ani każdym naciśnięciu zwykłego przycisku.
- **Natywne przejścia ekranów:** korzystaj z `expo-router` / `@react-navigation/native-stack` (prawdziwy natywny stack iOS/Android), a nie JS-owego stacka.

## 2. Flutter (Priorytet #2)

- **Krzywe i czasy:** preferuj `Curves.easeOutCubic` (`180–260ms`) dla kontrolek i `SpringSimulation` dla gestów i bottom sheetów. Unikaj `Curves.bounceOut` i `Curves.elasticOut` w aplikacjach użytkowych.
- **Wydajność przebudów:** owijaj animowane fragmenty w `AnimatedBuilder` / `ValueListenableBuilder` z przekazanym parametrem `child` (statyczne poddrzewo nie może się przebudowywać w każdej klatce) oraz `RepaintBoundary` przy ciężkich listach/wykresach.
- **Platformowy feel:**
  - `BouncingScrollPhysics` na iOS, `ClampingScrollPhysics` / `StretchingOverscrollIndicator` na Androidzie (Flutter robi to automatycznie przez `ScrollBehavior` — nie nadpisuj tego globalnie na sztywno).
  - Haptics przez `HapticFeedback.selectionClick()` / `lightImpact()`.
- **Przejścia ekranów:** `CupertinoPageRoute` na iOS (obsługa gestu swipe-back z lewej krawędzi!), `MaterialPageRoute` / `PredictiveBackPageTransitionsBuilder` na Androidzie.
