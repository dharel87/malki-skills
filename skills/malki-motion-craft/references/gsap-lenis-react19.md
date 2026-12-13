# Wzorzec integracji React 19 + Lenis + GSAP ScrollTrigger

Używaj tego wzorca na stronach kreatywnych z płynnym scrollem i przypiętymi sekcjami (jak `fusion.malkidesign.pl` i `opimal.pl`).

## 1. Globalna synchronizacja Lenis ↔ GSAP (jeden hook w `App.tsx`)

```tsx
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}
```

## 2. Bezpieczna sekcja z `useGSAP` i `gsap.matchMedia()`

```tsx
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".step-wrapper", {
          y: 32,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef}>
      {/* Zewnętrzny wrapper tylko dla GSAP — BEZ transition-* Tailwinda! */}
      <div className="step-wrapper">
        {/* Wewnętrzna karta może mieć mikrointerakcję CSS */}
        <div className="transition-colors duration-200 hover:border-amber-400/50">
          Etap 01
        </div>
      </div>
    </section>
  );
}
```

## 3. Najczęstsze błędy do unikania

- **Nie wywołuj `ScrollTrigger.refresh()` w pętli** — wywołuj raz po załadowaniu fontów (`document.fonts.ready`) lub zmianie dynamicznych filtrów/akordeonów zmieniających wysokość strony.
- **Nie mieszaj Framer Motion i GSAP na tym samym elemencie DOM.**
- **Przypięte sekcje (`.pin-spacer`) na mobile:** poniżej `768px` zwykle zastępuj długie pinowanie czystym pionowym układem z przełącznikami etapów — oszczędza to baterię i nie blokuje kciuka użytkownika.
