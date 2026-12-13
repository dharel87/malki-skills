---
name: malki-ship-ready
description: >-
  Finalizacja projektu do wdrożenia produkcyjnego: minimalizm kodu (zasady
  Ponytail), bezpieczeństwo i RODO, techniczne SEO + GEO (JSON-LD, llms.txt,
  /ai-info), cel Core Web Vitals 95+ oraz deploy na klasyczny hosting
  współdzielony (React/Vite + .htaccess) lub Vercel/Supabase. Używaj przed
  oddaniem projektu klientowi lub podczas code review końcowego.
---

# Malki Ship Ready

Domykaj różnicę między działającym MVP a stroną lub aplikacją gotową na realny ruch klientów w Polsce.

## 1. Minimalizm kodu (zasada Ponytail)

- **Usuwaj zbędny boilerplate:** nie twórz abstrakcji, fabryk ani warstw serwisowych „na zapas”, jeśli używasz ich w jednym miejscu.
- **Nie wycinaj tego, co chroni produkcję:** minimalizm NIGDY nie może usuwać walidacji wejścia (Zod), obsługi błędów, typowania TypeScript, zabezpieczeń ani dostępności.
- **Lekki bundle:** przed oddaniem usuń nieużywane paczki, dead code, komentarze debugowe i `console.log`. Stosuj lazy loading dla ciężkich widoków i bibliotek 3D (`React.lazy` / dynamiczny `import()`).

## 2. Bezpieczeństwo i RODO (minimum dla każdego klienta)

- **Zero sekretów w kodzie i paczkach klienta:** klucze prywatne, tokeny API i dane SMTP wyłącznie po stronie serwera / Edge Functions / `.env` (nigdy w prefixie `VITE_*` / `NEXT_PUBLIC_*`).
- **Ochrona formularzy kontaktowych:** walidacja po stronie klienta i serwera (np. Zod), pole honeypot lub Cloudflare Turnstile + limit zapytań (rate limiting).
- **RODO i przejrzystość:** pod formularzem wyraźna informacja o administratorze danych i link do Polityki Prywatności; brak ładowania ciężkich skryptów marketingowych (GA4/Pixel) przed zgodą użytkownika, jeśli projekt korzysta z ciasteczek śledzących.
- **W projektach SaaS / Supabase:** doinstaluj projektowo `npx skills add supabase/agent-skills --skill supabase --skill supabase-postgres-best-practices` i zawsze włączaj **Row Level Security (RLS)** na każdej tabeli.

## 3. Techniczne SEO + GEO (widoczność w Google i wyszukiwarkach AI)

Wczytaj szablony z [references/geo-seo-templates.md](references/geo-seo-templates.md):
- **SEO:** unikalne `<title>` i `<meta name="description">`, Open Graph, kanoniczny URL, `robots.txt`, `sitemap.xml`, obrazy WebP/AVIF z jawnym `width`/`height` (zero CLS) i fonty z `display=swap` (cel **95+ PageSpeed**).
- **JSON-LD:** `LocalBusiness` / `ProfessionalService` + `FAQPage` + `OfferCatalog` (dokładnie jak na `malkidesign.pl` i `fusion.malkidesign.pl`).
- **GEO (Generative Engine Optimization):** utwórz w katalogu publicznym plik **`/llms.txt`** (i opcjonalnie `/ai-info`) z czystym, faktograficznym opisem oferty, cennika/widełek, lokalizacji i danych kontaktowych dla modeli AI (ChatGPT, Perplexity, Gemini).

## 4. Deploy i checklista końcowa

- **Klasyczny hosting współdzielony (bez Dockera) lub Vercel:** wczytaj [references/deploy-hosting-shared.md](references/deploy-hosting-shared.md).
- **Końcowy odbiór przed publikacją:** przejdź jednorazowo [references/production-checklist.md](references/production-checklist.md).

## 5. Definition of Done (weryfikuj RAZ na końcu)

- [ ] Build produkcyjny przechodzi czysto bez błędów TS, dead code i wycieków sekretów.
- [ ] Strona posiada poprawne meta/OG, JSON-LD, `sitemap.xml`, `robots.txt` oraz `llms.txt` (GEO).
- [ ] Formularze mają walidację, ochronę anty-spam i link do polityki prywatności (RODO).
- [ ] Przygotowano konfigurację pod docelowy serwer (np. `.htaccess` dla hostingu współdzielonego lub konfigurację Vercel/Supabase).
