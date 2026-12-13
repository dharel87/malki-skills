# Archetyp 3: Monochrome Architectural Luxury (wzór: `opimal.pl`)

**Kiedy wybierać:** meble na wymiar, pracownie architektoniczne, budownictwo premium, obróbka CNC, motoryzacja/detailing, marki rzemieślnicze o wysokiej wartości koszyka.

## Tokeny CSS (`:root` / Tailwind v4 `@theme`)

```css
:root {
  --bg-obsidian: #0a0a0c;        /* główne tło */
  --bg-graphite: #141418;        /* karty i panele */
  --border-hairline: #24242b;    /* cienkie architektoniczne linie */
  --silver-pure: #f4f4f6;        /* tekst główny */
  --silver-light: #e4e4e7;
  --silver-brushed: #b8bcc6;     /* tekst drugorzędny */
  --silver-muted: #8b909c;       /* opisy techniczne */
  --font-sans: "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

.silver-text-gradient {
  background: linear-gradient(115deg, #fff, #e4e4e7 28%, #9ca3af, #f4f4f6, #a1a1aa);
  -webkit-background-clip: text;
  color: transparent;
}

.silver-cta {
  background: linear-gradient(135deg, #d4d4d8, #f4f4f6 42%, #b4b8c2);
  color: #0a0a0c;
  box-shadow: 0 0 32px rgba(228, 228, 231, 0.22), inset 0 1px rgba(255, 255, 255, 0.85);
}

.silver-hairline {
  background: linear-gradient(90deg, transparent 0%, rgba(228, 228, 231, 0.65) 50%, transparent 100%);
}
```

## Typografia i rytm

- **H1:** `text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.04] silver-text-gradient`
- **H2:** `text-3xl sm:text-5xl font-bold tracking-tight silver-text-gradient`
- **Etykiety techniczne i wymiary:** `font-mono text-xs tracking-[0.22em] uppercase text-[#8B909C] tabular-nums` (np. `CAD 1:20 · ±0.5 mm`, `4200 mm`).
- **Kontenery:** `max-w-7xl` dla głównych pasm, `max-w-6xl` dla kalkulatora.

## Charakterystyczne detale UI

- **Ścisła dyscyplina chromatyczna:** zero krzykliwych kolorów — jedynym „kolorem” jest fotografia materiałów (fornir, spiek, szczotkowana stal) oraz metaliczne przejścia srebra.
- **Navbar:** minimalistyczny `fixed top-0 inset-x-0 z-50 h-16 bg-[#0A0A0C]/85 backdrop-blur-xl`; 5 krótkich linków + obramowany CTA (`border-[#E4E4E7]/40 hover:bg-white/10`).
- **Signature Widgety w tym stylu:**
  - Hero z przejściem zsynchronizowanym ze scrollem (np. ukośna linia lasera dopasowana do kąta w logo).
  - Pionowa świecąca oś LED w scrollytellingu 4-etapowego procesu (z przełącznikiem `Siatka CAD / Wizualizacja LED` i klikalnymi próbkami materiałów).
  - 3-krokowy kalkulator budżetu (typ realizacji + suwak wielkości z metalicznym uchwytem + 3 standardy wykończenia → żywy przedział PLN + orientacyjny czas).
