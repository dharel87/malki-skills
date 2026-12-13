# Przepis: Full Page Snap Scroll (sekcje „zaskakujące" + morph koloru)

**Typ:** *snippet / silnik* (folder „Part WEBSITE"). Pełnoekranowe sekcje, które **snapują
jedna po drugiej** przy przewijaniu (fullPage.js); przy zmianie sekcji tekst wyjeżdża w górę
i wjeżdża z dołu, a **tło i kolor tekstu zmieniają się per sekcja** (z atrybutów `data-bg`/
`data-text-color`), zmienia się też „dynamiczne słowo" i rośnie linia. Podwójny pionowy
„SCROLL DOWN". To uniwersalny szkielet „SNAP 1 / SNAP 2 / SNAP 3 / SNAP 4".

**Podgląd na żywo:** https://nicolaipalmkvist.com/plane-snap-scroll-live-demo/
**Źródło:** [`assets/snap-scroll/SNAP-ON-SCROLL-TEMPLATE.json`](../assets/snap-scroll/SNAP-ON-SCROLL-TEMPLATE.json)
(`type: page`; nav + `#fullpage` z 4× `.section` + 2 widgety `html` = CSS + fullPage/GSAP).
**Wymaga:** Elementor; CDN: **fullPage.js 3.1.2** (+CSS) i **GSAP 3.11** + ScrollTrigger. Fonty: DM Sans.

## Jak działa (mechanizm)
Markup: `.navbar` (fixed) + `.scroll-text.left/.right` (pionowe etykiety) + `#fullpage` z
kolejnymi `.section`. Każda `.section` ma atrybuty `data-bg` (kolor tła) i `data-text-color`.
```js
new fullpage("#fullpage", {
  scrollingSpeed:1000, autoScrolling:true, navigation:false,
  onLeave:(origin,destination,direction)=>{
    // tekst wychodzący w górę + znikający
    gsap.to(origin.item.querySelector("h1"), { opacity:0, y:-100, duration:1.5 });
    // tekst wchodzący z dołu, w kolorze docelowym
    gsap.fromTo(destination.item.querySelector("h1"),
      { y:100, opacity:0 },
      { y:0, opacity:1, color:destination.item.getAttribute("data-text-color"), delay:.5 });
    // morph kolorów: tło sekcji + słowo + linia + nav + scroll-texty
    destination.item.style.backgroundColor = destination.item.getAttribute("data-bg");
    gsap.to([dynamicWord, line, navbarText, scrollTexts], { color:newTextColor });
    // rosnąca linia: szerokość = (index+1) * 150px
  }
});
```
**Sedno:** fullPage.js robi snap pełnoekranowy; `onLeave` synchronicznie animuje tekst
(out ↑ / in ↓), przebarwia całe UI na `data-text-color` i ustawia `data-bg` jako tło.
Każda sekcja niesie własną parę kolorów w atrybutach — łatwo dodać/zmienić.

## Jak użyć / dostroić
- Dodaj `.section` w `#fullpage` z `data-bg="#..."` + `data-text-color="#..."` i `h1`
  (etykieta SNAP). Dopisz słowo do tablicy `words[]` (dynamic word).
- **Tempo:** `scrollingSpeed`. **Linia:** mnożnik `(index+1)*150`. **Kierunek tekstu:** y±100.
- `scrollHorizontally:true` jest w configu — możesz mieć snap pionowy lub poziomy.

## Powiązania
- Rodzina fullPage.js Nicolaia: [recipes/fashion-template.md] (latające produkty),
  [recipes/juice-template.md] (slider smaków). Tu wariant **najprostszy/uniwersalny**:
  snap sekcji + morph koloru z atrybutów + przejścia tekstu. Patrz [components.md](../components.md) §9.
- Pionowy „SCROLL DOWN", morph koloru per sekcja — wzorce wspólne z wieloma herosami.

## Pułapki
- Klasy/ID (`#fullpage`, `.section`, `.navbar`, `.scroll-text`, `#dynamic-word`, `.line`)
  oraz atrybuty `data-bg`/`data-text-color` muszą zgadzać się ze skryptem — przenoś oba
  widgety `html` (CSS + JS) razem z sekcjami.
- Liczba `.section` ↔ długość `words[]` (dynamic word indeksowany `destination.index`).
- fullPage.js 3.1.2 z CDN (darmowa wersja — ukryj `.fp-watermark` jeśli się pojawi).
- To „one-off" efekt prezentacyjny (treść w `html`/sekcjach) — do landingów typu „kapsuły",
  nie do edycji treści przez klienta.
