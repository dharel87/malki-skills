# Stack i 3 zasady higieny skilli

## 3 złote zasady higieny
1. **Izolacja projektowa zamiast `-g`:** nie wrzucaj wszystkiego globalnie. GSAP i Three.js instaluj tylko w projektach kreatywnych, Supabase tylko w SaaS, WordPress tylko w projektach WP.
2. **Jedna komenda pod wszystkie CLI:** korzystaj z `install.mjs` (dla `malki-skills`) oraz `npx skills add` (zapisuje `skills-lock.json` i celuje flagą `-a` w `claude-code`, `codex`, `antigravity`).
3. **Bez ciężkich kombajnów procesowych na start:** pomijaj ogromne paczki (np. cały ECC, `obra/superpowers`, `playwright-mcp`), dopóki nie są realnie potrzebne.

## Ściągawka projektowych komend (TOP 5 z GitHuba)

### Strona kreatywna (React + Vite + GSAP + opcjonalnie 3D)
```powershell
npx skills add greensock/gsap-skills
npx skills add vercel-labs/agent-skills --skill react-best-practices --skill composition-patterns
# Opcjonalnie tylko gdy strona ma 3D:
npx skills add cloudai-x/threejs-skills --skill threejs-react-three-fiber --skill threejs-asset-pipeline --skill threejs-performance
```

### Aplikacja SaaS (Next.js + Supabase)
```powershell
npx skills add vercel-labs/agent-skills --skill react-best-practices --skill composition-patterns
npx skills add supabase/agent-skills --skill supabase --skill supabase-postgres-best-practices
```

### Aplikacja mobilna (React Native / Expo lub Flutter)
```powershell
# React Native / Expo:
npx skills add expo/skills
npx skills add vercel-labs/agent-skills --skill react-native-skills
# Flutter:
npx skills add flutter/agent-plugins
```

### Strona WordPress (Elementor Pro + opcjonalnie Gutenberg)
```powershell
# Nasz malki-wp-elementor (z install.mjs --profile wordpress) + oficjalny WP:
npx skills add WordPress/agent-skills
```
