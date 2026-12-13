# Przepis: Vertical Looping Hero (kolumny plakatów w pętli) — streaming

**Typ:** *sekcja hero / landing* (folder „Hero SECTIONs"). Hero strony streamingowej (typu
Streama/Netflix) z sygnaturą: **3 pionowe kolumny plakatów filmów przewijające się w pętli**
(jak pionowe marquee), środkowa w przeciwnym kierunku, z maską zanikania na górze/dole.
Obok nagłówek „Unlimited movies, TV shows and more." Czysty **CSS** (bez JS). Plik zawiera
też dalsze sekcje (siatka filmów, „Watch now", „Download…"), ale standout = looping columns.

**Podgląd na żywo:** https://nicolaipalmkvist.com/elementor-506/
**Źródło:** [`assets/vertical-looping-hero/Vertical Looping hero.json`](../assets/vertical-looping-hero/Vertical%20Looping%20hero.json)
(`type: page`, 9 sekcji; 39 obrazów w kolumnach; brak widgetów `html` — animacje w *Custom CSS* kontenerów).
**Wymaga:** sam Elementor. Fonty: **Krona One** (display), DM Sans.

## System marki (streaming, ciemny)
- Tło `#0F0F1C`/czarne; akcent **limonkowo-żółty** `#D7EF43` / `#DBFF00` (CTA, glow plakatów);
  tekst biały / szarości `#B9B9B9`/`#7A7A7A`.
- Plakaty: `border-radius:10px` + delikatny **limonkowy glow** `box-shadow: 0 0 10px rgba(215,239,67,.17)`.

## Sygnaturowy efekt: pionowe pętle kolumn (czysty CSS)
Każda kolumna = kontener `overflow:hidden`, stała wysokość (~720–800px), **maska zanikania**
krawędzi, w środku stos obrazów (zduplikowanych dla płynnej pętli) animowany `translateY`:
```css
/* kontener kolumny */
selector{
  overflow:hidden; height:720px; width:200px;
  -webkit-mask-image: linear-gradient(transparent, black 20%, black 80%, transparent 100%);
          mask-image: linear-gradient(transparent, black 20%, black 80%, transparent 100%);
}
#column1{ animation: scroll-vertical-col-1 45s linear infinite; gap:30px; }
@keyframes scroll-vertical-col-1{ 0%{transform:translateY(0)} 100%{transform:translateY(-139%)} }

#column2{ animation: vertical-scroll-reverse 50s linear infinite reverse; gap:30px; }  /* środkowa w drugą stronę */
#column3{ animation: scroll-vertical 50s linear infinite; gap:30px; }
```
- **Różne prędkości** (45s/50s/50s) i **środkowa `reverse`** dają „żywy" parallaksowy ruch.
- Wartość końcowa `translateY` (np. `-139%`, `-50.2%`) zależy od liczby/wysokości plakatów
  i tego, ile jest duplikatów — dobierana tak, by pętla była bezszwowa.
- Osobne kolumny **mobile** (`#column1-mobile…` + keyframe `looping` translateY(0→-100%),
  węższe na `max-width:360px`) — desktop ukryty na mobile i odwrotnie.

## Powtarzalne / powiązania
- **Pionowe marquee** (CSS `translateY` + mask + duplikat treści) — pionowy odpowiednik
  poziomego marquee z [components.md](../components.md) §3. Idealne do „ściany" plakatów/
  zdjęć/logo. Reuse: kontener `overflow:hidden`+mask, `#column` z `animation: …translateY`,
  zduplikuj zawartość; różne prędkości + jedna `reverse`.
- **Maska zanikania krawędzi** (`mask-image: linear-gradient(transparent,black 20%,…)`) —
  ten sam trik co `.logobg-wrapper` w marquee poziomym (GreenBird/Orange).
- **Limonkowy glow** na kartach (`box-shadow rgba(215,239,67,.17)`) — akcent marki.

## Pułapki
- Czysto CSS, ale **wartości `translateY%` trzeba dostroić** do liczby plakatów (inaczej
  „skok" na zapętleniu) — duplikuj zawartość kolumny i ustaw końcowe % na granicy bezszwu.
- Są **dwa komplety kolumn** (desktop `#column1..3` + mobile `#column1-mobile..3`) z `hide_*`
  — edytując, zmień oba albo ujednolić.
- Plakaty to obrazy w bibliotece (nie dynamiczne) — podmień ręcznie; zachowaj `gap` i wysokości.
- Plik to pełniejszy landing (9 sekcji), ale efekt-bohater to looping columns; resztę traktuj
  jak zwykłe sekcje treści.

> **Rola w skillu:** wzorzec „ściana mediów w pionowej pętli" + hero streamingowy. Pionowy
> brat marquee (§3). Dobre do stron filmowych/portfolio/galerii.
