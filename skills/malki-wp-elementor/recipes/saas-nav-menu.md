# Przepis: Navigation menu for SaaS — split „pill" header (dwie wyspy) + dropdown

**Typ:** *sekcja nawigacji* (Menu SECTION). Pływający header SaaS złożony z **dwóch
oddzielnych „wysp-pigułek"**: lewa (logo + linki Home/Pricing + **Functionalities z dropdownem**:
Create proposal / Insights & analytics / Sign contract / All features) i prawa (Sign in +
„Get access" + hamburger). Obie wyspy **chowają się i wjeżdżają na scroll** niezależnie.

**Źródła** (w [`assets/saas-nav-menu/`](../assets/saas-nav-menu/)):
- `Navigation menu for SaaS.json` — header (`type: page`: lewa + prawa wyspa + 2 widgety `html`).
- `Navigation menu for SaaS - Hamburger menu.json` — popup menu mobilne (`type: popup`;
  używa **jet-button** = JetElements, + form).
- **Wymaga:** Elementor Pro; popup hamburgera używa **JetElements** (`jet-button`). Font: Montserrat. Akcent niebieski.

## Sygnatura: dwie niezależne wyspy hide-then-reveal
Dwa pływające kontenery (`#menuhopin` = lewa nav-wyspa, `#menuhopin-right` = prawa CTA-wyspa),
każdy z własnym skryptem chowania na scroll (jak Northbound §4b, ale **rozdzielone**):
```js
addEventListener('scroll', ()=>{
  menuhopin.classList.toggle('headershow', scrollY > 75);          // lewa
  menuhopin-right.classList.toggle('headershow-right', scrollY>75);// prawa
});
```
- Klasy tła: `.menuhopin-background` (biała pigułka, cień, radius), linki w `.header_icon_list`
  (icon-list z ikonką + label), CTA w `.header-register`.
- **Dropdown „Functionalities":** natywny `nav-menu` z submenu (lub icon-list w panelu
  `.content_background`) — rozwijane pozycje pod linkiem.
- **Hamburger** zbudowany z 3 linii (`.mobile_menu_line_1..3` + warianty `_white_`) w
  okrągłym `.mobile_menu_outer` — otwiera popup.

## Popup hamburgera
Pełne menu (`type: popup`): duże linki (`jet-button`), `icon-box`, divider, mini-form,
dwa style przycisków (`.desktop-menu-white` / `.desktop-menu-grey`, `.desktop_burger_button`).

## Powiązania
- **Hide-then-reveal header** — [components.md](../components.md) §4b (Northbound `#menuhopin`).
  Tu wariant **split (dwie wyspy)** z osobnymi klasami `headershow`/`headershow-right`.
- **Pill nav** + dropdown — §4. Hamburger→popup — §7.
- Czysta sekcja nawigacji (kategoria „Menu/nav") — wstaw jako globalny header (Theme Builder).

## Pułapki
- Dwa skrypty (`#menuhopin` + `#menuhopin-right`) — przy reużyciu zachowaj **oba** ID i
  widgety `html`; próg `scrollY > 75` reguluje moment pojawienia.
- Popup hamburgera wymaga **JetElements** (`jet-button`) — bez wtyczki te przyciski nie wczytają się.
- To header (Theme Builder) — przypisz warunkiem; dropdown „Functionalities" podłącz pod
  realne menu WP lub linki.
- Media/ikony z bibliotekи — podmień.

> **Rola w skillu:** pierwszy wpis „Menu/nav" — split-pill header SaaS z dropdownem i
> hide-then-reveal. Komponenty: §4 (pill nav), §4b (hide-reveal), §7 (popup).
