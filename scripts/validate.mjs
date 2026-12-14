#!/usr/bin/env node
/**
 * Walidator repozytorium malki-skills:
 * sprawdza poprawność nagłówków YAML SKILL.md (standard agentskills.io)
 * oraz istnienie wszystkich relatywnych linków do references/ i scripts/.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILLS_DIR = path.resolve(__dirname, "..", "skills");

let errors = 0;
let skillCount = 0;

for (const entry of fs.readdirSync(SKILLS_DIR, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  skillCount += 1;
  const dirName = entry.name;
  const skillDir = path.join(SKILLS_DIR, dirName);
  const skillFile = path.join(skillDir, "SKILL.md");

  if (!fs.existsSync(skillFile)) {
    console.error(`[FAIL] ${dirName}: brak pliku SKILL.md`);
    errors += 1;
    continue;
  }

  const content = fs.readFileSync(skillFile, "utf8");
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    console.error(`[FAIL] ${dirName}/SKILL.md: brak poprawnego frontmattera YAML`);
    errors += 1;
    continue;
  }

  const fm = fmMatch[1];
  const nameMatch = fm.match(/^name:\s*([a-z0-9-]+)\s*$/m);
  const descMatch = fm.match(/^description:\s*(.+)/m);

  if (!nameMatch) {
    console.error(`[FAIL] ${dirName}/SKILL.md: brak poprawnego pola 'name' (małe litery/myślniki)`);
    errors += 1;
  } else if (nameMatch[1] !== dirName) {
    console.error(`[FAIL] ${dirName}/SKILL.md: name "${nameMatch[1]}" != nazwa katalogu "${dirName}"`);
    errors += 1;
  }

  if (!descMatch) {
    console.error(`[FAIL] ${dirName}/SKILL.md: brak pola 'description'`);
    errors += 1;
  }

  // Sprawdź relatywne linki Markdown do lokalnych plików
  const linkRegex = /\[[^\]]+\]\(([^)#\s]+)\)/g;
  let m;
  while ((m = linkRegex.exec(content)) !== null) {
    const href = m[1];
    if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:")) {
      continue;
    }
    const resolved = path.resolve(skillDir, href);
    if (!fs.existsSync(resolved)) {
      console.error(`[FAIL] ${dirName}/SKILL.md: zepsuty link lokalny -> ${href}`);
      errors += 1;
    }
  }

  // Sprawdź metadane Codexa (agents/openai.yaml)
  const openaiYaml = path.join(skillDir, "agents", "openai.yaml");
  if (!fs.existsSync(openaiYaml)) {
    console.error(`[FAIL] ${dirName}: brak pliku agents/openai.yaml`);
    errors += 1;
  } else {
    const yamlContent = fs.readFileSync(openaiYaml, "utf8");
    if (!/display_name:\s*.+/.test(yamlContent) || !/short_description:\s*.+/.test(yamlContent)) {
      console.error(`[FAIL] ${dirName}/agents/openai.yaml: brak display_name lub short_description`);
      errors += 1;
    }
  }

  console.log(`[OK] ${dirName} (${content.split(/\r?\n/).length} linii)`);
}

console.log(`\nZweryfikowano ${skillCount} skilli. Błędy: ${errors}`);
process.exit(errors > 0 ? 1 : 0);
