# Przepis: Cruise Ship Hero Section (wideo w tle + glass badge)

**Typ:** *sekcja hero* (folder „Hero SECTIONs") — gotowy, pełnoekranowy hero z wideo w tle
do wstawienia na górze strony. Sticky header + hero `100vh` z filmem (statek), serifowy H1,
glassmorphizmowy „eyebrow", dwa białe pill-buttony, pionowy „Scroll" i social w rogu.

**Podgląd na żywo:** https://playground.nicolaipalmkvist.com/elementor-651/
**Źródło:** [`assets/cruise-ship-hero/Cruise Ship Hero Section.json`](../assets/cruise-ship-hero/Cruise%20Ship%20Hero%20Section.json)
(`type: page`; sekcja menu + sekcja hero). Bez własnego JS — efekty natywne Elementora.
**Wymaga:** Elementor Pro. JSON nosi atrybuty wtyczek **ElementPack** (`ep_*` floating
effects), **JetElements/JetTricks** (`jet_*`), JupiterX icons (`jki`) — to ozdoby/legacy;
bez tych wtyczek hero i tak działa (core natywny). Można wyczyścić nieużywane pola.

## System marki (przykładowy — morski)
- Tło header `#0C0B0B` (prawie czarny) z dolną hairline `#FFFFFF3B`; tekst biały;
  niebieski hover `#054196` / `#046bd2`.
- Fonty: **El Messiri** (serif display — logo „Norwegian Cruise" + H1), **Karla** (nav/
  buttony/UI), **DM Sans** (paragraf).

## Budowa (co składa się na hero)
1. **Sticky header** (`sticky: top`, `z-index:99`): logo (`icon-list` z ikoną `fa-water` +
   El Messiri), `nav-menu` (pill, pointer „background", dropdown), button „Find a cruise"
   (biały pill). 3 kolumny 24/59/16.
2. **Hero `min-height:100vh`** z **wideo w tle**: `background_background: video`,
   `background_video_link` (.mov), `background_play_on_mobile: yes`, **Ken Burns** +
   gradientowy dark overlay (`#0000006B`, opacity .85). `custom_height ~850`.
3. **Glass eyebrow** „Your Home By The Sea": heading z `_background_color:#FFFFFF0D`,
   `border:1px #FFFFFF36`, `border-radius:50`, blur (`jkit_glass_blur_level`) — pigułka na szkle.
4. **H1 serif** „Lost at Sea, Found in Peace" (El Messiri 60px) + akapit (DM Sans).
5. **Dwa pill-buttony** (białe, hover niebieski) z ikonami strzałek (row-reverse).
6. **Pionowy „Scroll"** (text-editor `rotateZ:-90`) + obrazek strzałki w dół (absolute,
   link `#sec-1`) — kotwica „scroll down" (jak w [recipes/nordicus-template.md]).
7. **Social icons** w rogu (okrągłe, outline `#FFFFFF36`).

## Powtarzalne / powiązania
- **Hero z wideo + Ken Burns + dark overlay** — wspólne z [recipes/orange-running-club.md],
  [recipes/oak-studio.md]. Tu jako samodzielny, przeklejalny hero.
- **Glass-badge** (`#FFFFFF0D` + border + blur + radius 50) — wariant glassmorphizmu, por.
  [components.md](../components.md) §5 / §4b (Northbound `#glassm`).
- **Pionowy „SCROLL DOWN"** + strzałka-kotwica — jak Nordicus/Cloud9.
- **Pill nav + pill CTA** — biblioteka §4.

## Import / pułapki
- Wstaw jako sekcję na górze strony; podmień `background_video_link` na własny plik (krótki,
  skompresowany .mp4/.mov) + ustaw `background_video_fallback` (obraz) dla wolnych łączy.
- Pola `ep_*` / `jet_*` / `jki` to atrybuty ElementPack/Jet/JupiterX — jeśli nie masz tych
  wtyczek, zignoruj (lub usuń); hero opiera się na natywnych widgetach + tle wideo.
- `display_condition_*` w kolumnach to legacy (data 2022) — bez znaczenia, można wyczyścić.
- Wideo z `playground.nicolaipalmkvist.com/...` — podmień po imporcie; pamiętaj o wadze pliku.

> **Rola w skillu:** pierwszy wpis z kategorii „Hero SECTIONs" — samodzielny, premium hero
> wideo. Do szybkiego startu strony: ten hero + sekcje/efekty z innych przepisów + komponenty
> z [components.md](../components.md).
