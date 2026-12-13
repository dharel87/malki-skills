# Przepis: Juiceleon „Chameleon Juice" Hero (glass UI na wideo)

**Typ:** *sekcja hero* (folder „Hero SECTIONs"). Hero produktu (sok zmieniający kolor —
„chameleon") z **glassmorphizmowym UI na tle wideo**: frosted karta produktu, okrągłe
frosted pigułki pojemności (500/300/100 ml), szklane przyciski. Bez JS — wszystko na
`backdrop-filter` + tło wideo Elementora.

**Materiały:** `assets/juiceleon-hero/Juiceleon Template Hero.json` (`type: page`, 1 sekcja).
Wideo poglądowe/tutorial: `…/0 Nicolai/Inne/Chameleon Juice*.mp4/.mov` + `JuiceLeon Proejct.webp` (nie kopiowane).
**Wymaga:** Elementor Pro. Fonty: **DM Sans** (dominujący), Fjalla One. Paleta: zielona
(`#006622` fallback tła), biel/przezroczystości.

## Sygnatura: glassmorphism nad wideo
1. **Tło wideo** hero: kontener `background_background: video`, kolor fallback `#006622`.
   (To „chameleon" — film z sokiem zmieniającym barwę.)
2. **Frosted karta produktu** (`.card`):
   ```css
   .card{ backdrop-filter: blur(25px) saturate(100%); -webkit-backdrop-filter: blur(25px) saturate(100%);
          background-color: rgba(255,255,255,.1); border-radius:12px; border:1px solid rgba(255,255,255,.125); }
   ```
   W środku slideshow + nazwa/cena + przycisk „Buy" (gradient).
3. **Okrągłe frosted pigułki pojemności** (500/300/100 ml) — przyciski z trikiem kwadratu
   + szkłem:
   ```css
   selector a:before{ display:block; padding-top:100%;        /* kwadrat → koło z border-radius */
     backdrop-filter: blur(16px) saturate(150%); -webkit-backdrop-filter: blur(16px) saturate(150%);
     background-color: rgba(17,25,40,0); border:1px solid rgba(255,255,255,.125); }
   selector a{ display:inline-flex; } selector .elementor-button-content-wrapper{ align-items:center; }
   ```
   Aktywna pigułka pełna `#FFFFFF`, reszta półprzezroczysta `#FFFFFF61`.
4. **Szklany button** (`.button1`, `#FFFFFF61`) i biały „Place order".

## Powtarzalne / powiązania
- **Glassmorphism** (`backdrop-filter: blur+saturate` + rgba white + cienka biała ramka) —
  rodzina `#glassm` z [recipes/northbound-agency.md]/[recipes/roadtrip-template.md]
  ([components.md](../components.md) §4b). Tu zastosowany do **karty produktu i pigułek**.
- **Kwadratowa pigułka** (`a:before{ padding-top:100% }`) — ten sam trik co Fashion
  ([components.md](../components.md) §11), tu połączony ze szkłem = „frosted круг".
- **Hero z wideo** — rodzina [recipes/cruise-ship-hero.md] / [recipes/ice-cream-hero.md].
- Wzorzec „karta produktu z wyborem wariantu (ml) + Buy" — lekki pre-checkout w hero.

## Jak użyć / dostroić
- Tło: ustaw `background_background: video` (krótki, lekki klip) + kolor fallback marki.
- Karta i pigułki: skopiuj CSS `.card` / `a:before` do *Custom CSS*; dostrój `blur`/
  `saturate`/`rgba` do jasności tła (na ciemnym wideo glass wygląda najlepiej).
- Pigułki ml: aktywna = pełne tło, nieaktywne = `#FFFFFF61`; podmień na realny wybór wariantu.

## Pułapki
- `backdrop-filter` wymaga wsparcia przeglądarki + **półprzezroczystego tła pod spodem**
  (działa nad wideo/obrazem; nad płaskim kolorem efekt znika). Zawsze dawaj `-webkit-` prefix.
- W pliku jeden `blur(265px)` to literówka (zamiast 25) — popraw przy reużyciu.
- Wideo z `nicolaipalmkvist.com` — podmień; pamiętaj o wadze i `fallback`.
- Brak JS — to czysty glass-UI hero; „zmiana koloru" to po prostu film w tle.
