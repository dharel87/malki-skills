# Przepis: Nested Tabs — przełącznik wideo produktu (ikony, bez kodu)

**Typ:** *snippet / efekt* — pokaz produktu w stylu „Humane AI Pin": rząd **ikon** pod
materiałem, klik ikony **przełącza panel z autoodtwarzanym wideo** (różne ujęcia produktu).
Zbudowane na natywnym **Elementor Pro `nested-tabs`** — bez kodu/JS.

**Podgląd na żywo:** https://lifeonablock.com/live-demo-nested-tabs/
**Źródło:** [`assets/nested-tabs-video/Nested-tab.json`](../assets/nested-tabs-video/Nested-tab.json)
(`type: page`; demo-chrome Nicolaia + sekcja `nested-tabs`).
**Wymaga:** **Elementor Pro** (widget `nested-tabs`). Fonty: DM Sans / Manrope; akcent
fiolet `#8D5CE1`/`#6F5BCA`, zielony hover `#00B077`.

## Jak działa (mechanizm — natywny nested-tabs)
Widget `nested-tabs` skonfigurowany jako **galeria wideo przełączana ikonami**:
- **Taby = ikony** (puste `tab_title`): każdy tab ma `tab_icon` (stan normalny, SVG) i
  `tab_icon_active` (inny SVG dla aktywnego) — wizualnie podświetlenie aktywnej ikony.
- `tabs_direction: block-end` → pasek ikon **pod** zawartością (kontrolki na dole).
- `icon_size: 49`, `tabs_title_space_between: 25` — równy rząd ikon; tła/ramki tabów
  ustawione na transparentne (czysty „icon switcher").
- **Każdy panel** = widget `video` (`video_type: hosted`, `autoplay`, `loop`, `mute`,
  `aspect_ratio: 11` = kwadrat, `image_overlay` jako placeholder). Klik ikony → pokazuje
  inny film produktu (pendant-1.webm, pendant-3.webm…).
- Pod spodem typowy blok produktowy: H1 „An unfairly affordable luxury", cena, „Order Now!".

**Sedno:** to czysty, natywny sposób na **tabbed media gallery** — żadnego JS. Ikony jako
nawigacja + autoplay-loop-mute wideo w panelach = elegancki przełącznik ujęć produktu.

## Jak użyć / dostroić
- Wstaw `nested-tabs`; dla każdego taba: wyczyść tytuł, ustaw `tab_icon` + `tab_icon_active`
  (para SVG: nieaktywny/aktywny). Dodaj tyle tabów ile ujęć.
- W każdym panelu wstaw `video` (hosted, autoplay/loop/mute, `aspect_ratio` wg produktu,
  `image_overlay` = klatka-placeholder dla szybkiego ładowania).
- `tabs_direction: block-end` (ikony pod) lub `block-start` (nad). `icon_size`/spacing wg gustu.
- Wideo: krótkie, skompresowane `.webm`/`.mp4`; ustaw `play_on_mobile` jeśli ma grać na mobile.

## Powiązania
- Pokrewne użycie `nested-tabs` z **ACF** (Material/Care/Warranty) na stronach produktu —
  [recipes/milano-ecommerce.md] / [recipes/fashion-template.md]. Tu inny wariant: **taby-ikony
  przełączające wideo** zamiast tekstu.
- Wideo autoplay/loop/mute jak w wielu herosach; tu spięte z tabami.
- Demo-chrome (fioletowy pasek + biała sticky karta-nav z „Contact us / Sign in") to
  powtarzalny szkielet stron-demo Nicolaia (też w bento / horizontal-image-scroll).

## Pułapki
- Wymaga **Elementor Pro** (`nested-tabs`); bez Pro się nie zaimportuje.
- Tytuły tabów są puste — nawigację niosą **ikony**; pamiętaj o parze normal/active SVG,
  inaczej brak wskazania aktywnego.
- Wiele autoplay-wideo naraz = obciążenie; trzymaj klipy krótkie/lekkie, ustaw `image_overlay`.
- Media z `lifeonablock.com/...` — podmień po imporcie.
