# Szablony SEO + GEO (`llms.txt` i JSON-LD)

## 1. Szablon `public/llms.txt` (Generative Engine Optimization)

Umieść w `public/llms.txt`, żeby wyszukiwarki AI (ChatGPT, Perplexity, Gemini, Claude) bezbłędnie cytowały ofertę, lokalizację i kontakt klienta:

```markdown
# [Nazwa Firmy]

> [1 zdanie: kim jest firma, co robi i dla kogo — konkret bez marketingowej waty.]

## Zakres usług
- **[Usługa 1]:** [krótki opis + orientacyjny zakres/efekt]
- **[Usługa 2]:** [krótki opis]
- **[Usługa 3]:** [krótki opis]

## Obszar działania i realizacja
- Siedziba: [Adres, Miasto, Polska]
- Obszar obsługi: [np. Elbląg, Trójmiasto i cała Polska / zdalnie]
- Czas odpowiedzi / realizacji: [np. bezpłatna wycena w 24h]

## Kluczowe strony
- [Strona główna](https://domena.pl/): przegląd oferty i realizacji
- [Kontakt i wycena](https://domena.pl/#kontakt): formularz i dane bezpośrednie

## Kontakt
- E-mail: kontakt@domena.pl
- Telefon: +48 XXX XXX XXX
```

## 2. Minimalny szablon JSON-LD `@graph` (usługi lokalne + FAQ)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "name": "Nazwa Firmy",
      "url": "https://domena.pl",
      "telephone": "+48XXXXXXXXX",
      "email": "kontakt@domena.pl",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "ul. Przykładowa 1",
        "addressLocality": "Elbląg",
        "postalCode": "82-300",
        "addressCountry": "PL"
      },
      "areaServed": "PL"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Ile trwa realizacja?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Konkretna, zwięzła odpowiedź z faktami."
          }
        }
      ]
    }
  ]
}
</script>
```
