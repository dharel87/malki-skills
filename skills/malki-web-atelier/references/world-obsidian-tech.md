# Archetyp 1: Obsidian Tech Atelier (wzór: `malkidesign.pl`)

**Kiedy wybierać:** agencje cyfrowe, software house'y, firmy AI/automatyzacji, nowoczesny e-commerce B2B/B2C, konfiguratory 3D i produkty techniczne.

## Tokeny CSS (`@theme` / `:root`)

```css
:root {
  --surface-base: #0b0c0e;       /* główny obsydian */
  --surface-deep: #09090b;       /* głębsze pasma / stopka */
  --surface-card: #18181b;       /* karty (45–90% krycia) */
  --border-hairline: rgba(39, 39, 42, 0.8);
  --ink-primary: #f4f4f6;
  --ink-secondary: #d4d4d8;
  --ink-muted: #a1a1aa;
  --accent-primary: #f59e0b;     /* amber-500 */
  --accent-bright: #fbbf24;      /* amber-400 */
  --accent-tech: #00a8ff;        /* techniczny CAD / siatka (oszczędnie!) */
  --status-ok: #10b981;          /* aktywny status / metryki */
  --font-display: "Space Grotesk", system-ui, sans-serif;
  --font-sans: "Space Grotesk", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}
```

## Typografia i rytm

- **H1:** `text-4xl sm:text-5xl xl:text-[62px] font-black tracking-tight leading-[1.03] text-white`
- **H2:** `text-3xl sm:text-5xl font-black tracking-tight uppercase` (pojedyncze słowo-klucz wyróżnione `--accent-bright`)
- **Nadtytuły techniczne (eyebrows):** `font-mono text-xs tracking-[0.2em] uppercase text-amber-400` z numeracją `// 01. ZAKRES KOMPETENCJI`
- **Kontenery:** `max-w-7xl` dla głównych siatek, `max-w-4xl` dla FAQ i formularza kontaktowego. Odstępy sekcji: `py-20 sm:py-28`.

## Charakterystyczne detale UI

- **Tło Hero:** subtelna siatka techniczna + pojedynczy górny radial glow `radial-gradient(ellipse 70% 45% at 50% 0%, rgba(245,158,11,0.09), transparent 75%)`.
- **Navbar:** `sticky top-0 z-40 h-20 bg-[#0B0C0E]/85 backdrop-blur-md border-b border-zinc-800/80`; linki numerowane (`01. Usługi` … `05. FAQ`) + wyróżniony CTA telefonu z obramowaniem `border-amber-500/50`.
- **Primary CTA:** `rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-mono text-xs sm:text-sm font-black tracking-wide shadow-[0_0_28px_rgba(245,158,11,0.3)]`.
- **Signature Widgety w tym stylu:** przełącznik `Makieta UX / Gotowa Strona` z symulowanym wynikiem PageSpeed/Lighthouse, chipy szybkiej wyceny podpięte do formularza, opcjonalny pasek kontroli animacji (`1x / 2x`, `Wyłącz animacje`).
