# Checklista Production-Ready (Definition of Done przed oddaniem)

## Kod i wydajność
- [ ] `npm run build` i `tsc --noEmit` przechodzą z kodem `0`.
- [ ] Brak `console.log`, martwych plików i nieużywanych zależności w `package.json`.
- [ ] Obrazy zoptymalizowane (WebP/AVIF), Hero z `fetchpriority="high"`, pozostałe `loading="lazy"`, jawne `width`/`height` (zero CLS).
- [ ] PageSpeed Insights Mobile >= 90, Desktop >= 95.

## Bezpieczeństwo i RODO
- [ ] Zero kluczy prywatnych, haseł i plików `.env` w historii Git i w kodzie frontendu.
- [ ] Formularze mają walidację, honeypot/captcha i działający testowy odbiór wiadomości.
- [ ] Link do Polityki Prywatności (i ewentualnego banera zgód przy skryptach marketingowych).
- [ ] Ustawione nagłówki bezpieczeństwa (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).

## SEO, GEO i jakość końcowa
- [ ] Unikalne `<title>`, `<meta description>`, favicon, obrazek `og:image` (1200×630).
- [ ] Działają `/robots.txt`, `/sitemap.xml` i `/llms.txt`.
- [ ] Poprawny JSON-LD zweryfikowany pod kątem składni JSON.
- [ ] Przeszedł lekki audyt RWD (`scripts/rwd-check.mjs`) na `1440 / 1024 / 768 / 390` bez poziomego overflow i błędów konsoli.
