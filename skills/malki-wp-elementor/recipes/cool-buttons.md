# Przepis: Cool Buttons — 3 animowane przyciski (czysty CSS)

**Typ:** *biblioteka komponentów* — gotowa strona-ściągawka z **3 stylami animowanych
przycisków Elementora** (`.btn1`, `.btn2`, `.btn3`), każdy na czystym CSS (bez JS),
do skopiowania w dowolny projekt. To **kanoniczne źródło `.btn1`** (przycisk „fill"
reużywany w Nordicus/Wave Wood/Agenzi — tu w najczystszej formie).

**Źródło:** [`assets/cool-buttons/Cool-buttons-elementor.json`](../assets/cool-buttons/Cool-buttons-elementor.json)
(`type: page`; rząd przycisków z `custom_css` per widget). Tło `#FBFCFF`.
**Reuse:** w Elementorze ustaw na przycisku klasę `btn1`/`btn2`/`btn3` (*Advanced → CSS
Classes*) i wklej odpowiedni blok do *Custom CSS* przycisku. Ikona = FontAwesome arrow
(`icon_align: row-reverse`), pill `border-radius:41`.

**Paleta przykładów:** limonka `#D0FE71`, niebieski `#0071E3` → gradient `#25409E (140°)`;
fonty DM Sans / Montserrat (600).

## `.btn1` — „icon fill" (ikona rozlewa się na przycisk)
Ikona w okrągłym jasnym slocie; na hover **slot rozszerza się na całą szerokość**
(`padding-left:100px; margin-left:-100px`), a strzałka robi „shuffle" przez keyframes
`in`/`out` (translate + opacity). To efekt wcześniej widziany w Nordicus/Wave Wood —
tu pełny, czysty kod.
```css
.btn1 .elementor-button-icon{ background:#fff; color:#000; padding:12px 10px 10px 13px;
  border-radius:19px; transition:all .2s ease; }
.btn1 .elementor-button-icon > :first-child{ -webkit-animation:in .2s; }
.btn1 .elementor-button-text{ z-index:9; margin-left:20px; }
.btn1:hover .elementor-button-icon{ padding-left:100px; margin-left:-100px; }
.btn1:hover .elementor-button-icon > :first-child{ -webkit-animation:out .2s; }
/* + @-webkit-keyframes in / out (translate%+opacity shuffle) — patrz JSON */
```

## `.btn2` — „dot → fill" (kropka rozrasta się w tło)
Mała kropka (`::before` 10px) **rozrasta się do 300px** wypełniając przycisk limonką
`#D0FE71` na hover; ikona wjeżdża z `translateX(120px)→0`, tekst się przesuwa.
```css
.btn2 .elementor-button{ position:relative; overflow:hidden; }
.btn2 .elementor-button-content-wrapper::before{ content:""; position:absolute; top:50%;
  left:20px; transform:translateY(-50%); width:10px; height:10px; background:#000;
  border-radius:50%; transition:all .3s ease-out; }
.btn2 .elementor-button-icon{ transform:translateX(120px); transition:all .3s ease-out; }
.btn2 .elementor-button-text{ z-index:9; transform:translateX(17px); }
.btn2:hover .elementor-button-content-wrapper::before{ width:300px; height:300px;
  left:-120px; background:#D0FE71; }
.btn2:hover .elementor-button-icon,
.btn2:hover .elementor-button-text{ transform:translateX(0); }
```
(Bazowo: białe tło + czarna ramka 2px; hover tło/ramka → `#D0FE71`.)

## `.btn3` — „running text" (przewijający się napis + swap na hover)
Wewnątrz przycisku pływa nieskończony napis (`::before`/`::after` = „LEARN MORE ABOUT US”,
`@keyframes slide` translateX(-100%-8px), 3s linear infinite). Na hover marquee **zwija
się** (`scale:1 0`), a właściwy tekst przycisku wjeżdża na miejsce (margin-top/bottom 0).
```css
@keyframes slide{ 100%{ transform:translateX(calc(-100% - 8px)); } }
.btn3 .elementor-button{ position:relative; overflow:hidden; }
.btn3 .elementor-button-content-wrapper{ overflow:hidden; }
.btn3 .elementor-button-content-wrapper::before,
.btn3 .elementor-button-content-wrapper::after{ content:"LEARN MORE ABOUT US";
  position:absolute; white-space:nowrap; color:#000; animation:slide 3s linear infinite; }
.btn3 .elementor-button-content-wrapper::after{ left:calc(100% + 8px); }
.btn3 .elementor-button-text{ margin:20px 0 -20px; transition:.4s all ease; }
selector:hover .elementor-button-text{ margin:0; }
selector:hover .elementor-button-content-wrapper::before,
selector:hover .elementor-button-content-wrapper::after{ scale:1 0; }
```

## Pułapki
- CSS używa **zagnieżdżonej składni** (`.btn1{ .elementor-button-icon{…} }`) działającej
  w polu *Custom CSS* Elementora (CSS nesting); poza Elementorem rozwiń selektory.
- `.btn3` używa `selector:hover` (Elementor podmienia `selector` na ten przycisk) —
  zachowaj przy kopiowaniu.
- Kolory/teksty są przykładowe (limonka/niebieski, „LEARN MORE ABOUT US") — **podmień na
  paletę i treść projektu**.
- `.btn1` to ten sam efekt co opisywany przy Nordicus/Wave Wood — **używaj tego pliku jako
  źródła** (najczystszy). Patrz [components.md](../components.md) §2.
