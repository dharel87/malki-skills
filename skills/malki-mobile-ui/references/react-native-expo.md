# React Native / Expo — Wzorce UI/UX (Priorytet #1)

## 1. Architektura i komponenty natywne

- **Routing:** `expo-router` oparty o natywny `Stack` i `Tabs` (`NativeTabs` tam gdzie wspierane na iOS/Android). Zachowuj natywny przycisk wstecz i tytuł (Large Title na iOS, Material Top App Bar na Androidzie).
- **Listy wydajnościowe:** do list > 15 elementów używaj `@shopify/flash-list` lub zoptymalizowanego `FlatList` (`keyExtractor`, stabilne callbacki, `contentInsetAdjustmentBehavior="automatic"` na iOS). Nigdy `ScrollView` + `.map()` dla długich feedów.
- **Obrazy i ikony:** `expo-image` (z cache'owaniem, blurhash/thumbhash placeholder i płynnym `transition={200}`) zamiast podstawowego `<Image>` przy zasobach zdalnych. Ikony: `expo-symbols` (SF Symbols na iOS) z fallbackiem Lucide / Material Symbols na Androidzie.
- **Formularze i klawiatura:** używaj `react-native-keyboard-controller` (lub `KeyboardAvoidingView` z poprawnym `behavior={Platform.OS === 'ios' ? 'padding' : 'height'}`), `keyboardDismissMode="interactive"`, poprawne `keyboardType`, `textContentType` i `autoComplete` (autofill SMS/hasła!).

## 2. Adaptacyjność iOS vs Android w jednej bazie kodu

Jedna baza kodu NIE znaczy identyczny piksel w piksel UI na obu systemach:
- **Bottom Sheets:** `@gorhom/bottom-sheet` lub natywny `presentation: 'formSheet'` (Expo Router / iOS) ze wskaźnikiem uchwytu (grabber) i snap pointami.
- **Alerty i potwierdzenia:** dla destrukcyjnych akcji (usuwanie konta/danych) preferuj natywny `Alert.alert` lub systemowy ActionSheet na iOS i czytelny Material Dialog / Bottom Sheet na Androidzie.
- **Cienie i separatory:** na iOS subtelny hairline `StyleSheet.hairlineWidth` i delikatny cień (`shadowOpacity: 0.08–0.14`); na Androidzie spójne poziomy tonalne Material 3 (`elevation` + `surfaceContainer`).
- **Dotyk:** `Pressable` z natywnym `android_ripple` na Androidzie i subtelnym `scale(0.97)` / `opacity(0.85)` na iOS.

## 3. Tokeny i stylowanie (NativeWind / StyleSheet)

- Utrzymuj jeden plik `theme/tokens.ts` ze spójną skalą odstępów (`4, 8, 12, 16, 20, 24, 32`), zaokrągleń (`8, 12, 16, 24, 9999`) i semantycznych kolorów (`bg`, `surface`, `surfaceMuted`, `border`, `text`, `textMuted`, `accent`, `danger`).
- Nie nadużywaj `overflow: 'hidden'` z cieniem na tym samym `View` na iOS (ucina cień — rozdzielaj wrapper cienia i kontener z radius).
- Testuj zawsze z `allowFontScaling` (nie blokuj globalnie dostępności tekstu; zabezpieczaj układy przez `flexShrink: 1` i `numberOfLines`).
