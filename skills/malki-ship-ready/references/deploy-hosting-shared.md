# Deploy: Hosting współdzielony (React/Vite) vs Vercel / Supabase

## 1. Klasyczny hosting współdzielony (Apache / LiteSpeed — bez Dockera)

Dla klientów na zwykłym hostingu (LH, cyber_Folks, dHosting, Hostinger, home.pl):

1. W `vite.config.ts` upewnij się, że `base` odpowiada ścieżce wdrożenia (`'/'` dla domeny głównej lub `'./'` dla podkatalogu).
2. Wygeneruj `dist/` przez `npm run build` i dorzuć `public/.htaccess`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Wymuszenie HTTPS
  RewriteCond %{HTTPS} !=on
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # SPA fallback dla React Router (omija istniejące pliki, katalogi i llms.txt)
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  <FilesMatch "\.(js|css|woff2|webp|avif|svg|png|jpg)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "index\.html$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>
</IfModule>
```

3. Jeśli formularz kontaktowy nie ma backendu Node, użyj lekkiego endpointu PHP (z walidacją, honeypotem i SMTP) albo dedykowanego webhooka (n8n / Resend / Formspree) — nigdy nie zostawiaj kluczy API w bundle JS.

## 2. Chmura (Vercel / Cloudflare Pages + Supabase)

- Trzymaj zmienne środowiskowe w panelu projektu (`.env.local` dodane do `.gitignore`).
- W Next.js/Vercel włącz `headers()` w `next.config` (CSP, HSTS, `X-Content-Type-Options`).
- W Supabase sprawdź RLS na każdej tabeli publicznej i nigdy nie używaj `service_role` key w kodzie klienckim.
