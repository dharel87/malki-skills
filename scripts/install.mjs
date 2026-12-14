#!/usr/bin/env node
/**
 * Uniwersalny instalator malki-skills (Windows PowerShell, macOS, Linux).
 * Wspiera izolację projektową (zamiast -g) dla:
 *   - Google Antigravity (.agents/skills/)
 *   - OpenAI Codex       (.agents/skills/)
 *   - Claude Code        (.claude/skills/)
 *
 * Przykłady użycia (PowerShell / Bash):
 *   node scripts/install.mjs --target C:\Projekty\moj-klient --profile web-creative
 *   node scripts/install.mjs --target . --profile mobile-expo --agents all --init-templates
 *   node scripts/install.mjs --target . --profile wordpress --agents claude,antigravity
 *   node scripts/install.mjs --list
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");
const SKILLS_SRC = path.join(REPO_ROOT, "skills");
const PROJECT_TEMPLATES_SRC = path.join(REPO_ROOT, "templates", "project");

const PROFILES = {
  "web-creative": {
    label: "Strona WWW / Landing / Scrollytelling (React + Vite + Tailwind + GSAP)",
    skills: ["malki-start", "malki-web-atelier", "malki-motion-craft", "malki-design-audit", "malki-ship-ready"],
    recommendedExternal: [
      "npx skills add greensock/gsap-skills",
      "npx skills add vercel-labs/agent-skills --skill react-best-practices --skill composition-patterns",
    ],
  },
  "web-3d": {
    label: "Strona WWW 3D / WebGL (React + GSAP + Three.js / R3F)",
    skills: ["malki-start", "malki-web-atelier", "malki-motion-craft", "malki-design-audit", "malki-ship-ready"],
    recommendedExternal: [
      "npx skills add greensock/gsap-skills",
      "npx skills add vercel-labs/agent-skills --skill react-best-practices --skill composition-patterns",
      "npx skills add cloudai-x/threejs-skills --skill threejs-react-three-fiber --skill threejs-asset-pipeline --skill threejs-performance",
    ],
  },
  saas: {
    label: "Aplikacja SaaS (Next.js + TypeScript + Supabase)",
    skills: ["malki-start", "malki-web-atelier", "malki-motion-craft", "malki-design-audit", "malki-ship-ready"],
    recommendedExternal: [
      "npx skills add vercel-labs/agent-skills --skill react-best-practices --skill composition-patterns",
      "npx skills add supabase/agent-skills --skill supabase --skill supabase-postgres-best-practices",
    ],
  },
  "mobile-expo": {
    label: "Aplikacja mobilna React Native / Expo (iOS + Android)",
    skills: ["malki-start", "malki-mobile-ui", "malki-motion-craft", "malki-design-audit", "malki-ship-ready"],
    recommendedExternal: [
      "npx skills add expo/skills",
      "npx skills add vercel-labs/agent-skills --skill react-native-skills",
    ],
  },
  "mobile-flutter": {
    label: "Aplikacja mobilna Flutter (iOS + Android)",
    skills: ["malki-start", "malki-mobile-ui", "malki-motion-craft", "malki-design-audit", "malki-ship-ready"],
    recommendedExternal: [
      "npx skills add flutter/agent-plugins",
    ],
  },
  wordpress: {
    label: "WordPress + Elementor Pro (szablony Nicolai + opcjonalnie Gutenberg)",
    skills: ["malki-start", "malki-wp-elementor", "malki-design-audit", "malki-ship-ready"],
    recommendedExternal: [
      "npx skills add WordPress/agent-skills",
    ],
  },
  all: {
    label: "Wszystkie 7 własnych skilli (uwaga: używaj tylko gdy naprawdę potrzebujesz kompletu)",
    skills: [
      "malki-start",
      "malki-web-atelier",
      "malki-motion-craft",
      "malki-mobile-ui",
      "malki-design-audit",
      "malki-ship-ready",
      "malki-wp-elementor",
    ],
    recommendedExternal: [],
  },
};

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`
malki-skills installer (Claude Code + Google Antigravity + OpenAI Codex)

Użycie:
  node scripts/install.mjs --target <katalog_projektu> --profile <profil> [opcje]

Opcje:
  --target <sciezka>      Katalog docelowy projektu (wymagane, np. . lub C:\\Projekty\\klient)
  --profile <nazwa>       Profil izolacji projektowej (domyślnie: web-creative)
  --agents <lista>        Docelowe CLI: all | antigravity,codex,claude (domyślnie: all)
  --init-templates        Kopiuje szablony SPEC.md, PRODUCT.md, DESIGN.md, AGENTS.md, CLAUDE.md, GEMINI.md
                          (nie nadpisuje już istniejących plików!)
  --dry-run               Tylko pokazuje plan instalacji bez modyfikacji plików
  --list                  Wypisuje dostępne profile i rekomendowane komendy zewnętrzne
`);
  process.exit(0);
}

if (args.includes("--list")) {
  console.log("\nDostępne profile projektowe malki-skills:\n");
  for (const [key, cfg] of Object.entries(PROFILES)) {
    console.log(`- ${key}: ${cfg.label}`);
    console.log(`  Skille: ${cfg.skills.join(", ")}`);
    if (cfg.recommendedExternal.length) {
      console.log(`  Doinstaluj projektowo (opcjonalnie):`);
      for (const cmd of cfg.recommendedExternal) {
        console.log(`    ${cmd}`);
      }
    }
    console.log("");
  }
  process.exit(0);
}

const getArg = (flag, fallback = null) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const targetArg = getArg("--target");
const profileName = getArg("--profile", "web-creative");
const agentsArg = getArg("--agents", "all");
const initTemplates = args.includes("--init-templates");
const dryRun = args.includes("--dry-run");

if (!targetArg) {
  console.error("Błąd: podaj katalog projektu przez --target <sciezka> (lub uruchom --help).");
  process.exit(1);
}

const profile = PROFILES[profileName];
if (!profile) {
  console.error(
    `Nieznany profil: "${profileName}". Dostępne: ${Object.keys(PROFILES).join(", ")}`
  );
  process.exit(1);
}

const targetRoot = path.resolve(targetArg);
const requestedAgents =
  agentsArg === "all"
    ? ["antigravity", "codex", "claude"]
    : agentsArg.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

// Antigravity i Codex współdzielą .agents/skills/, Claude Code używa .claude/skills/
const destDirs = new Set();
if (requestedAgents.includes("antigravity") || requestedAgents.includes("codex")) {
  destDirs.add(path.join(targetRoot, ".agents", "skills"));
}
if (requestedAgents.includes("claude")) {
  destDirs.add(path.join(targetRoot, ".claude", "skills"));
}

if (destDirs.size === 0) {
  console.error("Błąd: --agents musi zawierać co najmniej jedną wartość z: all, antigravity, codex, claude.");
  process.exit(1);
}

console.log(`\n=== malki-skills | profil: ${profileName} ===`);
console.log(`Projekt docelowy: ${targetRoot}`);
console.log(`Agenci: ${requestedAgents.join(", ")}`);
console.log(`Skille (${profile.skills.length}): ${profile.skills.join(", ")}\n`);

for (const destBase of destDirs) {
  for (const skill of profile.skills) {
    const src = path.join(SKILLS_SRC, skill);
    const dst = path.join(destBase, skill);
    if (!fs.existsSync(src)) {
      console.error(`Brak źródła skilla: ${src}`);
      process.exit(1);
    }
    if (dryRun) {
      console.log(`[dry-run] kopiuj ${skill} -> ${dst}`);
    } else {
      fs.mkdirSync(destBase, { recursive: true });
      fs.rmSync(dst, { recursive: true, force: true });
      fs.cpSync(src, dst, { recursive: true });
      console.log(`[OK] ${skill} -> ${path.relative(targetRoot, dst)}`);
    }
  }
}

if (initTemplates) {
  console.log("\nSzablony startowe projektu:");
  for (const file of fs.readdirSync(PROJECT_TEMPLATES_SRC)) {
    const src = path.join(PROJECT_TEMPLATES_SRC, file);
    const dst = path.join(targetRoot, file);
    if (fs.existsSync(dst)) {
      console.log(`[pominięto — już istnieje] ${file}`);
    } else if (dryRun) {
      console.log(`[dry-run] utwórz ${dst}`);
    } else {
      fs.mkdirSync(targetRoot, { recursive: true });
      fs.copyFileSync(src, dst);
      console.log(`[OK] utworzono ${file}`);
    }
  }
}

if (profile.recommendedExternal.length > 0) {
  console.log("\nZalecane skille zewnętrzne (uruchom projektowo BEZ flagi -g wewnątrz tego repo):");
  for (const cmd of profile.recommendedExternal) {
    console.log(`  ${cmd}`);
  }
}
console.log("");
