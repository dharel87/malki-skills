# Archetyp 2: Quiet Luxury Organic Editorial (wzór: `fusion.malkidesign.pl`)

**Kiedy wybierać:** studia treningowe i wellness, kliniki/medycyna estetyczna, gastronomia, hotele/apartamenty, marki osobiste i lifestyle premium, które mają budzić ciepło, spokój i zaufanie.

## Tokeny CSS (Tailwind v4 `@theme`)

```css
@theme {
  --color-alabaster: #f5f3ee;    /* główne tło strony */
  --color-linen: #eceae4;        /* naprzemienne sekcje */
  --color-surface: #ffffff;      /* czyste karty podwyższone */
  --color-graphite: #1a1a1a;     /* główny atrament + ciemna stopka */
  --color-stone: #57534e;        /* tekst drugorzędny */
  --color-forest: #3d5239;       /* główny akcent CTA */
  --color-forest-hover: #2e3f2b;
  --color-forest-tint: #e9efe7;  /* subtelne badge i etykiety */
  --color-oak: #c8b6a0;          /* ciepły akcent pomocniczy */
  --color-oak-light: #e6dac8;
  --font-display: "Fraunces", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
}
```

## Typografia i rytm

- **Google Fonts:** `Fraunces` (`opsz,SOFT,WONK,wght@9..144,100,1,700..900`) + `Plus Jakarta Sans` (`400;500;600;700`).
- **H1:** `font-display text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-extrabold leading-[1.01] text-graphite`
- **H2:** `font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-graphite`
- **Kontenery i sekcje:** `max-w-7xl`, rytm sekcji `py-20 lg:py-28`, naprzemienne pasma `bg-alabaster` / `bg-linen`, na dole mocna kontrastowa stopka `bg-graphite text-alabaster`.

## Charakterystyczne detale UI

- **Navbar:** `fixed top-0 inset-x-0 z-50 h-20 bg-alabaster/85 backdrop-blur-md border-b border-graphite/10`; pigułkowy przycisk CTA (`rounded-full min-h-[44px] bg-forest text-white`).
- **Primary CTA:** `min-h-[52px] px-7 py-3.5 rounded-full bg-forest hover:bg-forest-hover text-white font-semibold`.
- **Kadrowanie zdjęć:** naturalne światło dzienne, autorskie kadrowanie w łuk (`rounded-t-full`) na zdjęciu głównym w Hero, nachodząca mniejsza karta zespołu lub pieczęć jakości.
- **Signature Widgety w tym stylu:** przypięta 4-etapowa ścieżka (`#droga`) z animowaną linią SVG i klikalnymi etapami, płynny pasek marquee z pauzą na hover, żywe filtry (trenerzy / grafik dzień vs tydzień / galeria z lightboxem).
