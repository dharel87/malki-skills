# Przepis: Northbound (agencja tech) — „kitchen sink" całej biblioteki Nicolaia

**Co to jest:** pełny, wielopodstronowy Kit agencji digital/tech w stylu Nicolai Palmkvist
— i zarazem **najlepszy pojedynczy przykład jego całej biblioteki komponentów**. W jednym
szablonie spina ~10 wcześniej udokumentowanych efektów + kilka nowych. Estetyka: jasne tła,
niebieski akcent `#0071E3`, serif display (Kameron) + Montserrat, zaokrąglone karty,
glassmorphizmowy header, mnóstwo mikro-animacji.

**Podgląd na żywo:** https://elementor-template.lifeonablock.com/
**Źródła** (w [`assets/northbound-agency/`](../assets/northbound-agency/)):
- `Northbound Template.zip` — **pełny Elementor Kit** (Elementor + Pro). Najpełniejszy import.
- Strony: `Homepage`, `2.Services`, `3.About-us`, `4.Our-Work`, `5.Countact-us` + `Header`,
  `Footer`. Wideo instruktażowe (39 MB) nie kopiowane.
- **Wymaga Elementor Pro**; w widgetach `html` GSAP + ScrollTrigger (CDN). Niektóre widgety
  noszą atrybuty JetTricks/JetParallax (satellite images) — w manifeście tylko Elementor+Pro,
  więc te efekty są opcjonalne/legacy.

## System marki (globalne tokeny są ustawione)
- Niebieski `#0071E3` (akcent/CTA) → gradient do `#25409E`; biel `#FFFCFC`, szarości
  `#FBFBFB`/`#F8F9FA`; akcenty fiolet/róż (`#9913C9`, `#401B4D`, hover menu `#FFB4FF`);
  zielony „Get template" `#61CE70→#52ECA5`.
- Fonty: **Kameron** (serif display — nagłówki), **Montserrat** (UI/body, 500/600),
  Manrope/Nunito pomocniczo.
- **Dwukolorowe nagłówki:** słowa w `<span class="tofarver">` dostają drugi kolor (akcent).

## Reużyte komponenty (mapa na bibliotekę — patrz [components.md](../components.md))
Northbound to praktycznie galeria tych wzorców w akcji:
- **`.btn1`** (icon-fill) i **`.btn3`** (running-text) — §2 / [recipes/cool-buttons.md].
- **Sticky-circle / image-expand** (`.stickey_circle_wrap`/`.circle`/`.reveal`) — Homepage;
  §8 / [recipes/wave-wood.md], [recipes/forest-tower-denmark.md].
- **Clip-path reveal + sticky-stack** (`.custom-gallery`/`.desktopPhoto`/`.desktopContentSection`)
  — Services/Our-Work; §8 / [recipes/reveal-content-on-scroll.md].
- **Rotate on scroll** (`.scroller` + 9× `.slide`) — About; §8 / [recipes/nike-shoe-rotate.md].
- **Marquee** (`.marquee`/`item scroll`) — §3.
- **Toggle Do/Don't** (`.toggle`/`.toggle-slider`/`.do` + `.anim/.anim2 delay`) — Homepage/
  Services; jak [recipes/greenbird-agency.md].
- **Karty `.card-left`/`.card-right`** w `.main`/`.row` — sekcja „Our Work" (naprzemienne karty).

## Nowe komponenty (warte dodania do biblioteki)
1. **Hide-on-scroll-then-reveal header** (`#menuhopin`): nagłówek `position:fixed` startuje
   schowany `transform:translateY(-110px)`; JS dodaje klasę `.headershow` (→ `translateY(0)`)
   gdy `scrollY > 575`. Efekt: pasek „wskakuje" dopiero po przewinięciu hero.
   ```js
   addEventListener('scroll',()=>{ menuhopin.classList.toggle('headershow', scrollY>575) });
   ```
2. **Glassmorphizmowy header** (`#glassm`): `background: rgba(255,255,255,.01)`,
   `backdrop-filter: blur(25px)`, miękki cień; link hover `letter-spacing:5px; font-weight:800`.
   (Krewny `#glassm` z [recipes/roadtrip-template.md].)
3. **Rotujący okrągły badge tekstowy** (widget `text-path`, tekst po okręgu „Contact ✦ let's
   talk ✦") z `custom_css: selector svg{ animation: rotate 8s linear infinite }`. Sticky w
   rogu, hover `grow`, podmiana tła na hover (strzałka). Świetne „let's talk" CTA.
4. **Blur-in char reveal** (footer): JS rozbija `h4` na `<span>` per znak, GSAP `fromTo`
   `{x:'-100%', filter:'blur(8px)', opacity:0}` → `{x:0, blur:0, opacity:1, stagger:.05,
   ease:power4.out}` z ScrollTrigger `scrub`. Wariant blur-reveal (inny niż Oak — per znak + slide).
5. **Horizontal scroll panels** (`.scroll-container-parent`/`.sticky-section`/`.scroll-container`/
   `.panel`/`.tag`) — przypięta sekcja z poziomym przewijaniem paneli (Homepage). Pinned
   horizontal scroll na GSAP.

## Podstrony
- **Homepage** — hero „We Build Together" (zdjęcie + glass karta), marquee, sekcja „Who Are
  We?", „Some Of Our Work" (karty rozłożone / horizontal panels), sticky-circle, toggle, CTA.
- **Services** — usługi + clip-path reveal sekcje + toggle.
- **About** — zespół + **rotate-on-scroll** (9 slajdów) + opinie.
- **Our Work** — portfolio: karty naprzemienne `.card-left/right` + clip-path reveal.
- **Contact** — sekcja kontakt (fiolet) + formularz + rotujący badge; dwie wersje (desktop/mobile).

## Import / pułapki
1. **Cały Kit:** Elementor → *Narzędzia → Importuj Kit/Website* → `Northbound Template.zip`.
2. Header ma notkę „Can't edit header? See FAQ" — to przez `#menuhopin` fixed + JS; edytując,
   zachowaj `_element_id` `menuhopin`/`glassm` i widget `html` ze skryptem scrolla.
3. Reużyte efekty wymagają swoich klas + widgetów `html` (GSAP) — przenoś sekcję razem z kodem.
   Mapę „klasa → komponent" masz wyżej; szczegóły w [components.md](../components.md).
4. JetTricks/JetParallax (satellite images, parallax) — jeśli brak wtyczek, te ozdoby znikają,
   layout zostaje. Manifest wymaga tylko Elementor + Pro.
5. Media → `elementor-template.lifeonablock.com/...` (Kit ściąga; pojedyncze JSON nie).

> **Rola w skillu:** to **referencyjny „master"** — jeśli budujesz rozbudowaną stronę agencji
> i chcesz złożyć wiele efektów Nicolaia naraz, zacznij od Northbound i [components.md].
> Pokrewny komponentowo [recipes/agenzi-template.md] (agencja) i [recipes/roadtrip-template.md]
> (glassm). Większość „silników" już znasz z osobnych przepisów — tu działają razem.
