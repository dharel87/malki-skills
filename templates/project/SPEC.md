# SPEC.md — 5 twardych wymagań przed uruchomieniem agenta

> Wypełnij ten plik w 5 minut **zanim** zlecisz agentowi pierwsze zadanie. To wyłącza zgadywanie i „AI slop”.

## 1. Cel biznesowy i odbiorca
- **Dla kogo:** [np. właściciele domów z Elbląga i Trójmiasta szukający mebli na wymiar]
- **Główna akcja użytkownika (1 CTA):** [np. rezerwacja darmowego pomiaru / pobranie wyceny]

## 2. Architektura i stack
- **Platforma:** `web` | `expo` | `flutter` | `wordpress` | `saas`
- **Stack:** [np. React 19 + Vite + Tailwind v4 + GSAP + Lenis]
- **Hosting / Deploy:** [np. klasyczny hosting współdzielony `.htaccess` / Vercel + Supabase / App Store + Google Play]

## 3. Kierunek wizualny i referencje (3–5 wzorów)
- **Archetyp:** `Obsidian Tech Atelier` | `Quiet Luxury Organic Editorial` | `Monochrome Architectural Luxury` | `Własny`
- **Signature Interactive Proof Widget:** [np. kalkulator wyceny PLN / przełącznik CAD vs LED / filtr grafiku]
- **Linki lub zrzuty referencyjne:**
  1. [link lub plik w `./refs/`]
  2. [link lub plik w `./refs/`]

## 4. Twarde ograniczenia i bezpieczeństwo
- **RODO / formularze:** [np. walidacja Zod + honeypot/Turnstile + link do polityki prywatności]
- **Czego NIE robić:** [np. brak fioletowych gradientów, brak ciężkich wtyczek, PageSpeed >= 95]

## 5. Definition of Done (kiedy zadanie jest skończone)
- [ ] Działa pełny build produkcyjny bez błędów TS/CSS.
- [ ] Przeszedł lekki audyt RWD (`1440 / 1024 / 768 / 390`) bez poziomego overflow i błędów konsoli.
- [ ] Wdrożono SEO + GEO (`JSON-LD`, `llms.txt`, `sitemap.xml`) lub wymagania sklepów (App Store / Google Play).
