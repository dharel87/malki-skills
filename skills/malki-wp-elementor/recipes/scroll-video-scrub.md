# Przepis: Scroll-scrub video (Watermelon)

**Efekt:** użytkownik przewija stronę myszką, a wideo „przewija się" razem z nim —
klatka po klatce, w przód i w tył, dokładnie proporcjonalnie do pozycji scrolla.
Wideo jest przyklejone na ekranie (sticky), a wysoka „pusta" sekcja-trigger pełni
rolę paska postępu przewijania.

**Źródło:** [Nicolai Palmkvist] „Play video on scroll – GSAP ScrollTrigger Elementor".
- Szablon do importu: [`assets/scroll-video-scrub/Watermelon-Template.json`](../assets/scroll-video-scrub/Watermelon-Template.json)
- Wideo demo efektu (mp4) leży w katalogu źródłowym klienta (folder „watermelon").

## Jak to działa (mechanizm)

1. Widget **`video`** Elementora w trybie:
   - `video_type: "hosted"` + `hosted_url` (własny plik, najlepiej krótki klip),
   - `mute: "yes"`, `loop: "yes"`, `controls: ""` (ukryte), `preload: "auto"`,
   - `sticky: "top"` + `sticky_parent: "yes"`, `_z_index: 1`,
   - `image_overlay` jako placeholder do czasu załadowania.
2. Widget **`html`** wstrzykuje biblioteki z CDN i skrypt GSAP:
   - jQuery 3.7.1, GSAP 3.4.0, ScrollTrigger 3.3.3.
   - skrypt dodaje wideo klasę `.video-background`, rejestruje ScrollTrigger
     i tworzy timeline, który **mapuje pozycję scrolla na `video.currentTime`**.
3. **Trigger:** `#container` — wysoki kontener. Timeline:
   `start: "top top"`, `end: "bottom bottom"`, `scrub: true`. Czyli od momentu, gdy
   góra triggera dotknie góry okna, do momentu gdy dół triggera dotknie dołu okna,
   `currentTime` jedzie od `0` do `video.duration`.
4. **iOS hack + blob:** po `loadedmetadata` ustawia fromTo na `currentTime`; po 1 s
   pobiera wideo przez `fetch`→`blob`→`createObjectURL` i podmienia `src`, żeby
   scrubbing działał płynnie (Safari nie pozwala scrubować `currentTime` na zwykłym
   streamie). `touchstart` „odblokowuje" wideo na mobile.

## Pełny skrypt (widget HTML)

```html
<script src="https://cdn-script.com/ajax/libs/jquery/3.7.1/jquery.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.4.0/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.3.3/ScrollTrigger.min.js"></script>

<script>
$( document ).ready(function() {
    $('video').addClass('video-background');

    const video = document.querySelector(".video-background");
    let src = video.currentSrc || video.src;

    function once(el, event, fn, opts) {
        var onceFn = function (e) { el.removeEventListener(event, onceFn); fn.apply(this, arguments); };
        el.addEventListener(event, onceFn, opts);
        return onceFn;
    }
    once(document.documentElement, "touchstart", function () { video.play(); video.pause(); });

    gsap.registerPlugin(ScrollTrigger);
    let tl = gsap.timeline({
        defaults: { duration: 1 },
        scrollTrigger: { trigger: "#container", start: "top top", end: "bottom bottom", scrub: true }
    });
    once(video, "loadedmetadata", () => {
        tl.fromTo(video, { currentTime: 0 }, { currentTime: video.duration || 1 });
    });

    setTimeout(function () {
        if (window["fetch"]) {
            fetch(src).then(r => r.blob()).then(r => {
                var blobURL = URL.createObjectURL(r);
                var t = video.currentTime;
                once(document.documentElement, "touchstart", function () { video.play(); video.pause(); });
                video.setAttribute("src", blobURL);
                video.currentTime = t + 0.01;
            });
        }
    }, 1000);
});
</script>
```

## Struktura sekcji (z szablonu)

- **Sekcja 1 — sticky wrapper** (`container`, `flex_direction: row`, `sticky: top`):
  zawiera widget `video`. Wideo zostaje na ekranie podczas przewijania.
- **Sekcja 2 — trigger** (`container`, `content_width: full`, `flex_direction: column`,
  `min_height: 510vh`): bardzo wysoka, „pusta" sekcja. **To ona steruje scrubbingiem.**
  Im wyższa (np. 510vh), tym wolniej/dłużej przewija się film. To tutaj musi być
  ustawione CSS ID `container` (`_element_id: "container"`), bo skrypt celuje w `#container`.
- Kolejne sekcje — normalna treść strony (nagłówki, przyciski, cennik z hover-opacity itd.).

> ⚠️ W oryginalnym eksporcie `_element_id` bywa pusty — przy odtwarzaniu MUSISZ ręcznie
> ustawić CSS ID na `container` dla wysokiej sekcji-triggera, inaczej `#container` nie
> zostanie znaleziony i efekt nie zadziała.

## Jak dostroić / zmodyfikować

- **Szybkość przewijania filmu:** zmień `min_height` triggera (`510vh` → wyżej = wolniej).
- **Inny film:** podmień `hosted_url` w widgetcie `video` (krótki, dobrze skompresowany
  klip; długie wideo = duże skoki klatek). Idealnie wideo eksportowane z **gęstymi
  klatkami kluczowymi (all-keyframe / GOP=1)** dla płynnego scrubbingu.
- **Placeholder:** podmień `image_overlay` na pierwszą klatkę filmu.
- **Wersje GSAP:** trzymaj się par jak wyżej; nowsze GSAP też zadziała, ale `currentTime`
  jako property tween wymaga ScrollTrigger.

## Odtworzenie od zera (checklist)

1. Sekcja sticky z widgetem `video` (hosted, mute, loop, bez kontrolek, sticky top).
2. Wysoka sekcja-trigger `min_height: 510vh`, CSS ID = `container`.
3. Widget `html` ze skryptem powyżej (na tej samej stronie).
4. Reszta treści w natywnych widgetach (edytowalne w WP).
5. Eksport jako szablon JSON → import w Elementorze u klienta → podmiana mediów.
