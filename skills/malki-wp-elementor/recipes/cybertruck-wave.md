# Przepis: Cybertruck „Wave Effect" — galeria coverflow na hover (czysty CSS)

**Typ:** *snippet / komponent* (folder „Part WEBSITE"). Rząd kart-zdjęć w perspektywie 3D;
**hover na kartę wypycha ją do przodu**, a sąsiednie karty odchylają się jak „fala"
(coverflow) z narastającym grayscale/przyciemnieniem. **Czysty CSS** (selektory rodzeństwa),
bez bibliotek JS. Na karcie pojawia się tytuł + przycisk.

**Podgląd na żywo:** https://lifeonablock.com/wave-effect/
**Źródło:** [`assets/cybertruck-wave/elementor-6149-2025-03-03.json`](../assets/cybertruck-wave/elementor-6149-2025-03-03.json)
(`type: page` „Cypertruck One Pager"; efekt w 2 widgetach `html` — markup + `<style>`).
Reszta strony: hero Krona One + Lottie + sekcje (kontekst Cybertruck/one-pager).
**Wymaga:** tylko Elementor + widget `html` (markup + CSS). Fonty: Krona One (nagłówki),
Manrope (body). Brak JS/bibliotek.

## Jak działa (mechanizm — sibling cascade)

Markup: `.wrapper > .imgs-parent > .img*N` (każdy `.img` = `background-image` + `.content`
z `h3` + `.btn`).
```css
.imgs-parent{ display:flex; gap:.4rem; perspective:60rem; }          /* scena 3D */
.img{ width:8rem; height:19rem; background-size:cover; border-radius:8px;
  filter:grayscale(0) brightness(.7);
  transition:transform 1.25s var(--transition), filter 3s var(--transition), width .3s; }
--transition: cubic-bezier(0.1,0.7,0,1);

.img:hover{ transform:translateZ(17.375rem); filter:brightness(.9); }  /* wyjście do przodu */

/* fala na kolejnych kartach (general sibling cascade) */
.img:hover + *        { transform:translateZ(14.77rem) rotateY(35deg); filter:grayscale(.2) brightness(.9); z-index:-1; }
.img:hover + * + *    { transform:translateZ(9.73rem)  rotateY(40deg); filter:grayscale(.4) brightness(.8); z-index:-2; }
.img:hover + * + * + *{ transform:translateZ(4.17rem)  rotateY(35deg); filter:grayscale(.6) brightness(.7); }
/* …kolejne stopnie = coraz mniejszy translateZ + większy grayscale (zanikanie fali) */

.content{ position:absolute; bottom:0; opacity:0; visibility:hidden; transition:.3s; }
.btn{ background-image:linear-gradient(140deg,#0071E3 42%,#25409E 100%); border-radius:15px;
  opacity:0; visibility:hidden; }
.img:hover .content, .img:hover .btn{ opacity:1; visibility:visible; }  /* reveal treści */
```
Sedno: scena z `perspective`, a `:hover` + **łańcuch `+ *`** nadaje kolejnym kartom rosnący
`rotateY` i malejący `translateZ` → efekt rozchodzącej się fali / okładkowego coverflow.
Przyciemnienie/odbarwienie buduje głębię. `.btn` to ten sam niebieski gradient co cool-buttons.

## Jak użyć / dostroić
- Wklej markup `.wrapper`/`.imgs-parent`/`.img` (z własnymi `background-image`) do jednego
  widgetu `html`, a `<style>` do drugiego (lub razem). Liczba `.img` dowolna.
- **Siła fali:** wartości `translateZ`/`rotateY`/`grayscale` w kolejnych `+ *` (im więcej
  stopni, tym dłuższa „fala"). **Wypchnięcie aktywnej:** `.img:hover translateZ`.
- **Szerokość kart:** `.img{ width }` (+ `transition: width` dla rozsuwania).
- Treść karty: `.content h3` + `.btn` (reveal na hover).

## Pułapki
- Efekt fali używa **`+ *` (następne rodzeństwo)** — CSS nie cofa się wstecz, więc fala
  „rozchodzi się w prawo" od kursora (wizualnie symetrię daje perspektywa). Jeśli chcesz
  fali w obie strony, trzeba JS lub duplikacji — domyślnie tu CSS-only forward-cascade.
- To **niezależny widget HTML** — obrazy są w `style="background-image:url(...)"`, nie w
  bibliotece mediów WP; podmień URL-e (źródłowe wskazują `nicolaipalmkvist.com/...`).
- Mało edytowalne dla klienta (markup w `html`) — to komponent „wow", nie sekcja treści.

> **Powiązania:** kuzyn innych galerii „po krzywej" Nicolaia — łukowy marquee
> ([recipes/cloud9-roadtrip.md]) i spread-on-scroll ([recipes/visionpro-vr.md]) — ale ten
> jest **czysto CSS na hover** (bez scrolla/JS). Patrz [components.md](../components.md) §11
> (mikrointerakcje). Przycisk `.btn` = gradient z [recipes/cool-buttons.md].
