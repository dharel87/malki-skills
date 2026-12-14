---
name: malki-ship-ready
description: >-
  Finalizuje projekt do wdrożenia produkcyjnego: minimalizm kodu (Ponytail),
  bezpieczeństwo i RODO, techniczne SEO + GEO (JSON-LD, llms.txt, /ai-info),
  wydajność Core Web Vitals 95+ oraz konfiguracja deployu na klasyczny hosting
  współdzielony (.htaccess) lub Vercel/Supabase. Używaj na końcu realizacji
  przed przekazaniem projektu klientowi.
---

# Malki Ship Ready

Zamknij przepaść między działającym MVP a projektem gotowym na ruch klientów w Polsce.

## Krok 1: Minimalizm i czystość kodu (Ponytail)

- **Prostota bez zbędnych warstw:** utrzymuj płaską, czytelną strukturę kodu; wprowadzaj abstrakcję dopiero wtedy, gdy realnie powtarza się w wielu miejscach.
- **Pełna tarcza jakości:** zachowaj ścisłe typy TypeScript, walidację wejścia (Zod) i obsługę błędów przy jednoczesnym usunięciu nieużywanych paczek, martwego kodu i `console.log`.
- **Lekki bundle:** stosuj dynamiczny `import()` / `React.lazy` dla ciężkich widoków i scen 3D.

## Krok 2: Bezpieczeństwo i RODO

- **Izolacja sekretów:** klucze prywatne, tokeny API i dane SMTP trzymaj wyłącznie po stronie serwera / Edge Functions / `.env` (poza kodem przeglądarki).
- **Ochrona formularzy:** wdróż walidację Zod po obu stronach, pole honeypot lub Cloudflare Turnstile oraz limit zapytań.
- **RODO:** pod każdym formularzem umieść informację o administratorze danych i link do Polityki Prywatności; skrypty marketingowe ładuj dopiero po wyrażeniu zgody.
- **SaaS / Supabase:** w projektach bazodanowych używaj projektowego `supabase/agent-skills` (`supabase`, `supabase-postgres-best-practices`) i włącz **Row Level Security (RLS)** na każdej tabeli.

## Krok 3: Techniczne SEO + GEO (Google i wyszukiwarki AI)

Wczytaj szablony z [references/geo-seo-templates.md](references/geo-seo-templates.md) i wdróż komplet:
- Unikalne `<title>`, `<meta name="description">`, Open Graph (`og:image` 1200×630), `canonical`, `robots.txt`, `sitemap.xml`, obrazy WebP/AVIF z jawnym `width`/`height` i fonty z `display=swap` (cel **95+ PageSpeed**).
- **JSON-LD `@graph`:** `ProfessionalService` / `LocalBusiness` + `FAQPage` + `OfferCatalog`.
- **GEO:** wygeneruj **`public/llms.txt`** (i opcjonalnie `/ai-info`) z konkretnym, faktograficznym opisem oferty, lokalizacji i kontaktu dla modeli AI.

## Krok 4: Konfiguracja deployu i odbiór końcowy

- Dla hostingu współdzielonego (`.htaccess` + SPA fallback + nagłówki cache/security) lub Vercel/Supabase wczytaj [references/deploy-hosting-shared.md](references/deploy-hosting-shared.md).
- Wykonaj jednorazowy przegląd końcowy według [references/production-checklist.md](references/production-checklist.md).

## Kryterium ukończenia

Build produkcyjny i `tsc --noEmit` przechodzą czysto, formularze mają walidację + ochronę anty-spam + RODO, w projekcie działają JSON-LD, `sitemap.xml`, `robots.txt` i `llms.txt`, a konfiguracja docelowego hostingu jest gotowa do wgrania.
