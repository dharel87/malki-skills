# Przepis: Nike Shoe — Rotate on Scroll (tarcza obrazów, GSAP)

**Typ:** *snippet / efekt* (folder „Part WEBSITE"). Produkt (but) „obraca się" przy
przewijaniu. Trik: kilka ujęć-obrazów ułożonych jak **szprychy koła** (każdy obrócony
wokół dalekiego punktu), a scroll **obraca całą tarczę**, wprowadzając kolejne ujęcia do
centrum → wrażenie obracającego się produktu. Czysty GSAP ScrollTrigger (bez canvas/sekwencji).

**Podgląd na żywo:** https://lifeonablock.com/shoe-live-demo
**Źródła** (w [`assets/nike-shoe-rotate/`](../assets/nike-shoe-rotate/)):
- `Nike-shoe-only-section.json` — **czysta sekcja** (`type: container`): `.scroller` + 9×
  `.slide` (obrazy) + 1 widget `html` z GSAP. Kanoniczne źródło efektu.
- `Nike Shoe Rotate On Scroll.json` — pełna strona demo (nav, hero, sekcje wokół efektu).
- **Wymaga:** Elementor + GSAP 3.11 + ScrollTrigger (CDN). Fonty: Karla + Contrail One.

## Jak działa (mechanizm)

Markup: `.scroller` (wysoki trigger) zawiera nałożone obrazy `.slide` (po jednym ujęciu
buta). JS (widget `html`):
```js
const slides = document.querySelectorAll('.slide');
let isMobile = innerWidth <= 768;

// 1) ustaw każdy obraz jako "szprychę": obrót wokół punktu 2300px PONIŻEJ środka
slides.forEach((slide, i) => {
  let angle = isMobile ? i*10 : (i*10) - 10;
  gsap.to(slide, { rotation: angle, transformOrigin: "0% 2300px" });
});

// 2) scroll obraca CAŁĄ tarczę → kolejne ujęcia wjeżdżają do centrum
let speed = 30;
ScrollTrigger.create({
  trigger: '.scroller', start:"top top", end:"bottom bottom",
  onUpdate: (self) => {
    gsap.to(slides, { rotation: (i) => {
      let baseAngle = isMobile ? i*10 : (i*10)-10;
      return baseAngle - self.progress * speed;   // odejmuje kąt wraz z postępem scrolla
    }});
  }
});
```
**Sedno:** `transformOrigin: "0% 2300px"` przesuwa oś obrotu daleko pod element, więc obrót
o kilka stopni przesuwa obraz po wielkim łuku (jak wskazówka zegara). 9 ujęć rozstawionych
co ~10° + globalny obrót sterowany scrollem = „karuzela/obrót produktu". `speed` = ile
stopni przejedzie cała sekwencja na pełnym przewinięciu.

## Jak użyć / dostroić
- Wstaw `Nike-shoe-only-section.json`; podmień 9 obrazów `.slide` (kolejne ujęcia produktu
  — najlepiej zdjęcia tego samego obiektu pod różnymi kątami lub renderowane klatki obrotu).
- **Promień łuku:** `transformOrigin "0% 2300px"` (większa wartość = łagodniejszy, większy
  łuk). **Rozstaw ujęć:** `i*10` (stopnie między klatkami). **Tempo:** `speed`.
- `.scroller` musi być **wysoki** (np. 200–300vh) — to on daje „drogę" przewijania na obrót.

## Pułapki
- To **nie** sekwencja klatek na canvasie ani sprite — to obracane `<img>` wokół odległej
  osi. Najlepiej działa, gdy ujęcia są spójne (ten sam kadr, obiekt obracany).
- Klasy `.scroller`/`.slide` muszą zgadzać się ze skryptem; przenoś widget `html` z sekcją.
- Liczba `.slide` ↔ rozstaw kątów: dla N ujęć dobierz `i*kąt` tak, by pokryły zakres obrotu.
- GSAP z CDN — wymaga internetu.

> **Powiązania:** rodzina „scroll-driven" Nicolaia — patrz [components.md](../components.md) §8.
> Krewny scrub-video ([recipes/scroll-video-scrub.md]) i spread-on-scroll
> ([recipes/visionpro-vr.md]): tu scroll steruje **obrotem tarczy obrazów** zamiast
> `currentTime` wideo czy rozkładania kart.
