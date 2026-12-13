# Przepis: Ice Cream Hero Section (split-headline wokół wideo)

**Typ:** *sekcja hero* (folder „Hero SECTIONs"). Pełnoekranowy hero, którego sygnaturą jest
**dwudzielny nagłówek opływający centralny produkt/wideo** („Chocolate makes" po lewej +
„Everything better." po prawej, a w środku film/zdjęcie produktu) na tle wideo, z pływającymi
PNG (kawałki czekolady) animowanymi CSS Ken Burns i podwójnym pionowym „SCROLL DOWN".

**Podgląd na żywo:** https://nicolaipalmkvist.com/ice-cream-project/
**Źródła** (w [`assets/ice-cream-hero/`](../assets/ice-cream-hero/)):
- `Ice-cream-hero.json` — sekcja (`type: page`: fixed nav + hero + sticky-bottom bar).
- `Ice-cream-hero.mp4` (1.4 MB) — realne wideo tła (przykładowe).
- **Wymaga Elementor Pro**; bez JS — efekty natywne + CSS `@keyframes`. JSON nosi
  atrybuty **Dynamic.ooo** (`dce_visibility_*`) — legacy/ozdoby, można zignorować/wyczyścić.

## System marki (przykładowy — czekoladowy)
- Ciepłe brązy (tło wideo); tekst biały. Fonty: **DM Sans** (wszystko; nagłówek waga **900**,
  60px/line-height 75). Minimalistyczny, „food/product".

## Budowa (co składa się na hero)
1. **Fixed nav** (`position: fixed`, `z-index:99`): logo (`icon-list`) + linki Home/Shop/
   About/Contact (DM Sans, „Home" pogrubione na 800 = aktywny). Przezroczyste tło.
2. **Hero `min-height:100vh`, `background_background: video`** (`background_video_link` .mov,
   `background_video_end:5` = 5-sek pętla, `background_video_fallback` = obraz) + klasa
   `scroll-container`.
3. **Split headline wokół centrum:** wewnętrzny kontener row z dwiema kolumnami — lewy
   heading („Chocolate makes", align left) i prawy („Everything better.", align right) —
   a między/za nimi **centralny obraz produktu** (lody) na osi. To daje efekt „tekst opływa
   produkt" (jak „HOW?" za statkiem).
4. **Pływające dekoracje PNG** (`.choco1`/`.choco2`, kawałki czekolady) z **CSS Ken Burns**:
   ```css
   .choco2{ transform-origin:center; animation:kenBurns 10s ease-in-out infinite alternate; }
   @keyframes kenBurns{ 0%{transform:scale(1)} 100%{transform:scale(1.05)} }  /* choco1: 1.09 */
   ```
   Rozmieszczone absolutnie wokół hero (różne skale/pozycje) — subtelny „oddech".
5. **Podwójny pionowy „SCROLL DOWN"** — dwa heading-i `position:fixed` po bokach,
   `_transform_rotateZ:-90` (lewy) i `270` (prawy), fadeIn.
6. **Sticky-bottom bar** (`sticky: bottom`): social-icons (lewy) + „Contact us" (prawy,
   podkreślony). Spina dół ekranu.

## Powtarzalne / powiązania
- **Split-headline wokół produktu** — koncepcyjny krewny hero Cloud9/Roadtrip (słowo-bohater
  + obiekt na osi), ale **natywny Elementor** (bez Lenis/GSAP).
- **CSS Ken Burns na dekoracjach** (`@keyframes scale`) — lekki sposób na „żywe" PNG bez JS;
  reużywalny wszędzie (por. slideshow Ken Burns w Orange/Oak, tu czysty CSS na elementach).
- **Podwójny SCROLL DOWN** + **bg video + fallback** + **sticky-bottom bar** — wzorce hero.
- **Hero z wideo** — rodzina [recipes/cruise-ship-hero.md] (tam glass-badge; tu split-headline).

## Import / pułapki
- Wstaw jako pierwszą sekcję; podmień `background_video_link` (+ `background_video_fallback`
  obraz) i centralny PNG produktu oraz dekoracje `.choco*`.
- Pozycje split-headline i PNG-ów są na **absolutnych offsetach/marginesach** dopasowanych do
  konkretnego produktu — przy zmianie grafiki trzeba je przestawić (to „ręcznie komponowany"
  hero, nie auto-layout).
- `dce_visibility_*` (Dynamic.ooo) — legacy, bez wpływu; usuń jeśli przeszkadza.
- Wideo/PNG z `nicolaipalmkvist.com/...` — podmień po imporcie.

> **Rola w skillu:** druga „Hero SECTIONs" — wzorzec „tekst opływa produkt + bg video" na
> czystym Elementorze. Para z [recipes/cruise-ship-hero.md]. Lekka alternatywa dla kodowych
> herosów ([recipes/cloud9-roadtrip.md]).
