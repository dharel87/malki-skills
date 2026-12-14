# malki-skills

Uniwersalny, lekki i bezkonfliktowy zestaw **7 własnych skilli** w otwartym standardzie [Agent Skills](https://agentskills.io) (`SKILL.md` + `agents/openai.yaml`), zbudowany według zasad **mattpocock/skills** (*writing-for-agents*, pozytywne promptowanie, granice faz, obowiązkowy prototyp 3 wariantów) oraz stylu **Malki Design** (`malkidesign.pl`, `fusion.malkidesign.pl`, `opimal.pl`) i aplikacji **React Native / Expo** oraz **Flutter**.

Działa identycznie w **Claude Code**, **Google Antigravity** i **OpenAI Codex** (na **macOS** i **Windows PowerShell** — zero skryptów Bash-only i zero ciężkich serwerów MCP).

---

## Zawartość pakietu (7 skilli)

| Skill | Zakres | Kiedy używać |
|---|---|---|
| `malki-start` *(user-invoked)* | Router procesu + `PHASE-BOUNDARIES.md` (Kontynuuj / `/clear` / Handoff / Subagent / `/compact`) | Gdy pytasz *„od czego zacząć?”* lub kończysz fazę |
| `malki-web-atelier` | 3 archetypy wizualne (*Obsidian Tech*, *Organic Editorial*, *Monochrome Luxury*), **obowiązkowy prototyp 3 wariantów** (`UI-PROTOTYPE.md`, `?variant=A\|B\|C`), tokeny `@theme`/`:root`, polska konwersja, *Signature Interactive Proof Widget* | Strony WWW, landingi, sklepy, aplikacje SaaS |
| `malki-motion-craft` | Rozdział ruchu na 2 warstwy: mikrointerakcje (Emil Kowalski) + scrollytelling (GSAP + Lenis) z twardą izolacją od klas `transition-*` Tailwinda + ruch mobilny (Reanimated / Flutter) | Każda strona z animacjami lub aplikacja mobilna |
| `malki-mobile-ui` | Domyślnie **React Native / Expo** i **Flutter** + referencje natywne **Apple HIG / SwiftUI** i **Android Material 3 / Compose** + checklista App Store / Google Play | Aplikacje mobilne iOS & Android |
| `malki-design-audit` | Tryby `critique`, `distill`, `harden`/`break-ui`, `polish`, `learn-taste` + lekki skrypt `scripts/rwd-check.mjs` oparty o **Playwright CLI** (1440/1024/768/390, bez ciężkiego MCP) | Jednorazowa kontrola końcowa przed oddaniem |
| `malki-ship-ready` | Minimalizm kodu (Ponytail), bezpieczeństwo & RODO, techniczne SEO + **GEO (`llms.txt`, JSON-LD)**, deploy na klasyczny hosting współdzielony (`.htaccess`) lub Vercel/Supabase | Finalizacja produkcyjna |
| `malki-wp-elementor` | Zintegrowany `nicolai-skill`: biblioteka `components.md`, 30+ przepisów (`recipes/`) i 90+ szablonów `.json` / Kitów `.zip` pod **WordPress + Elementor Pro** | Wyłącznie projekty WordPress / Elementor Pro |

Dodatkowo w `templates/`:
- `templates/project/` — szablony startowe (`SPEC.md`, `PRODUCT.md`, `DESIGN.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`).
- `templates/obsidian-vault/` — gotowy starter lokalnego vaultu w **Obsidianie** jako pamięć studia i klientów między sesjami.

---

## 3 zasady higieny instalacji (żeby nie zepsuć kontekstu)

1. **Izolacja projektowa zamiast `-g`:** nie wrzucaj wszystkich skilli globalnie. Instaluj w katalogu konkretnego projektu tylko profil pasujący do danego zlecenia (`greensock/gsap-skills` i `threejs-skills` tylko na stronach kreatywnych, `supabase/agent-skills` tylko w SaaS, `WordPress/agent-skills` + `malki-wp-elementor` tylko w WP).
2. **Jedna komenda pod wszystkie CLI:**
   - Własne skille: `node scripts/install.mjs --target <projekt> --profile <profil> --init-templates` (wgrywa jednocześnie do `.agents/skills/` dla Antigravity + Codex oraz `.claude/skills/` dla Claude Code) **lub** przez `npx skills add dharel87/malki-skills --skill <nazwa> -a claude-code -a codex -a antigravity`.
   - Skille zewnętrzne: `npx skills add ...` (zapisuje `skills-lock.json` w projekcie).
3. **Bez ciężkich kombajnów procesowych na start:** pomijaj ogromne paczki (np. cały ECC, `obra/superpowers`, `addyosmani/agent-skills`, `playwright-mcp`), dopóki nie potrzebujesz pełnego workflow worktrees + TDD.

---

## Szybki start (Windows PowerShell)

```powershell
# Podgląd profili
npm run list

# 1. Strona kreatywna WWW (React + Vite + Tailwind + GSAP)
node scripts/install.mjs --target C:\Projekty\klient-www --profile web-creative --init-templates
cd C:\Projekty\klient-www
npx skills add greensock/gsap-skills
npx skills add vercel-labs/agent-skills --skill react-best-practices --skill composition-patterns

# 2. Strona 3D / WebGL (dodatkowo selektywne Three.js)
node scripts/install.mjs --target C:\Projekty\klient-3d --profile web-3d --init-templates
cd C:\Projekty\klient-3d
npx skills add greensock/gsap-skills
npx skills add vercel-labs/agent-skills --skill react-best-practices --skill composition-patterns
npx skills add cloudai-x/threejs-skills --skill threejs-react-three-fiber --skill threejs-asset-pipeline --skill threejs-performance

# 3. Aplikacja SaaS (Next.js + Supabase)
node scripts/install.mjs --target C:\Projekty\moj-saas --profile saas --init-templates
cd C:\Projekty\moj-saas
npx skills add vercel-labs/agent-skills --skill react-best-practices --skill composition-patterns
npx skills add supabase/agent-skills --skill supabase --skill supabase-postgres-best-practices

# 4. Aplikacja mobilna (React Native / Expo lub Flutter)
node scripts/install.mjs --target C:\Projekty\apka-expo --profile mobile-expo --init-templates
cd C:\Projekty\apka-expo
npx skills add expo/skills
npx skills add vercel-labs/agent-skills --skill react-native-skills
# (dla Fluttera: --profile mobile-flutter + npx skills add flutter/agent-plugins)

# 5. Strona WordPress (Elementor Pro + opcjonalnie Gutenberg)
node scripts/install.mjs --target C:\Projekty\klient-wp --profile wordpress --init-templates
cd C:\Projekty\klient-wp
npx skills add WordPress/agent-skills
```

> Uwaga: przy instalacji `vercel-labs/agent-skills` świadomie **pomijamy** `web-design-guidelines`, żeby nie dublowało `malki-design-audit` / `malki-web-atelier`.

---

## Walidacja repozytorium

```powershell
npm run validate
```
