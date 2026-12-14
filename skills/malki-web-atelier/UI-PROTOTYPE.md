# UI Prototype — 3 warianty przed finalnym kodem

Wzorowane na `prototype/UI.md` z `mattpocock/skills` i sprawdzonym przełączniku `POMYSŁ 01 / 02 / 03` z `opimal.pl`. Cel: dać użytkownikowi **3 strukturalnie różne propozycje** w przeglądarce w kilka minut, zanim zainwestujesz czas w pełny szlif.

## Zasady prototypowania

1. **Różnice strukturalne, nie kosmetyczne:** warianty `A`, `B`, `C` muszą różnić się **układem, hierarchią informacji i sposobem wejścia w interakcję** (np. `A`: asymetryczny split z kartą dowodową, `B`: pełnoekranowy hero editorial z obrazem wiodącym, `C`: techniczny blueprint / interaktywny podgląd produktu na starcie). Sama zmiana koloru albo nagłówka to korekta, nie prototyp.
2. **Osadzenie na docelowej trasie (preferowane):** renderuj warianty bezpośrednio na właściwej ścieżce (np. `/`), sterowane parametrem `?variant=A|B|C`. Użytkownik ocenia projekt w realnym kontekście danych i gęstości.
3. **Szybkość ponad szlifem:** na tym etapie pomiń testy, rozbudowaną obsługę błędów i integrację z backendem (użyj realistycznych danych lokalnych). Skup się na architekturze i pierwszym wrażeniu.

## Struktura w kodzie

Wyeksportuj 3 niezależne komponenty (`VariantA`, `VariantB`, `VariantC` — bez narzucania wspólnego sztywnego `<Layout>`) oraz jeden pływający pasek `PrototypeSwitcher`:

```tsx
const variant = searchParams.get("variant") ?? "A";
return (
  <>
    {variant === "A" && <VariantA />}
    {variant === "B" && <VariantB />}
    {variant === "C" && <VariantC />}
    {import.meta.env.DEV && <PrototypeSwitcher variants={["A", "B", "C"]} current={variant} />}
  </>
);
```

## Pływający przełącznik (`PrototypeSwitcher`)

- Mała, kontrastowa pigułka przypięta na dole ekranu (`fixed bottom-4 left-1/2 -translate-x-1/2 z-50`), wyraźnie odróżniająca się od projektu.
- Elementy: przycisk `←`, nazwa wariantu z krótkim opisem (np. `A · Split Atelier`), przycisk `→`.
- Aktualizuje parametr URL `?variant=` (link gotowy do wysłania klientowi i odporny na odświeżenie).
- Obsługuje klawisze `ArrowLeft` / `ArrowRight` (z pominięciem, gdy fokus jest w `input`, `textarea` lub `[contenteditable]`).
- **Zawsze ukryty w buildzie produkcyjnym** (`import.meta.env.DEV` / `process.env.NODE_ENV !== "production"`).

## Zamknięcie prototypu (po decyzji użytkownika)

1. Zapisz werdykt w `DESIGN.md` (który wariant wygrał lub jakie elementy łączymy i dlaczego).
2. Opcjonalnie zachowaj zestaw wszystkich 3 wariantów na gałęzi pomocniczej `prototype/<nazwa>` jako źródło pierwotne.
3. Na gałęzi roboczej wdróż zwycięski wariant jako czysty kod produkcyjny i usuń pozostałe warianty oraz `PrototypeSwitcher`.
