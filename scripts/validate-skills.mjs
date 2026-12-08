#!/usr/bin/env node
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_DIR = join(ROOT, "skills");

const errors = [];
const warnings = [];
const skills = [];

const BLOCK_MARKERS = new Set([">", ">-", "|", "|-", ">+", "|+", ">2", "|2"]);

function stripQuotes(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return null;

  const data = {};
  const isBlock = {};
  let current = null;

  for (const rawLine of match[1].split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const indent = rawLine.length - rawLine.trimStart().length;

    if (indent === 0) {
      const idx = trimmed.indexOf(":");
      if (idx === -1) continue;
      const key = trimmed.slice(0, idx).trim();
      const rest = trimmed.slice(idx + 1).trim();

      if (BLOCK_MARKERS.has(rest)) {
        data[key] = "";
        isBlock[key] = true;
        current = key;
      } else if (rest === "") {
        data[key] = {};
        isBlock[key] = false;
        current = key;
      } else {
        data[key] = stripQuotes(rest);
        isBlock[key] = false;
        current = null;
      }
      continue;
    }

    if (!current) continue;

    if (isBlock[current]) {
      data[current] += (data[current] ? " " : "") + trimmed;
      continue;
    }

    if (typeof data[current] === "object") {
      const idx = trimmed.indexOf(":");
      if (idx === -1) continue;
      const key = trimmed.slice(0, idx).trim();
      data[current][key] = stripQuotes(trimmed.slice(idx + 1).trim());
    }
  }

  return data;
}

function listDirs(path) {
  return readdirSync(path).filter((entry) => statSync(join(path, entry)).isDirectory());
}

function checkLinks(skillName, skillDir, markdown, seen) {
  const linkPattern = /\]\(([^)]+)\)/g;
  let match;

  while ((match = linkPattern.exec(markdown)) !== null) {
    const rawHref = match[1].trim();
    if (!rawHref) continue;
    if (/^(https?:|mailto:|tel:|#)/.test(rawHref)) continue;

    const href = rawHref.split("#")[0].split("?")[0];
    if (!href) continue;

    if (href.startsWith("../")) {
      errors.push(`${skillName}: enlace fuera del skill: ${rawHref}`);
      continue;
    }

    if (href.startsWith("/")) continue;

    const target = join(skillDir, href);
    if (!existsSync(target)) {
      errors.push(`${skillName}: enlace roto: ${rawHref}`);
    }
    seen.add(target);
  }
}

function checkReferenceUsage(skillName, skillDir, seen) {
  const refsDir = join(skillDir, "references");
  if (!existsSync(refsDir)) return;

  for (const entry of readdirSync(refsDir)) {
    const full = join(refsDir, entry);
    if (statSync(full).isFile() && !seen.has(full)) {
      warnings.push(`${skillName}: referencia no enlazada: references/${entry}`);
    }
  }
}

if (!existsSync(SKILLS_DIR)) {
  console.error("No existe el directorio skills/.");
  process.exit(1);
}

const names = new Set();

for (const dirName of listDirs(SKILLS_DIR)) {
  const skillDir = join(SKILLS_DIR, dirName);
  const skillFile = join(skillDir, "SKILL.md");

  if (!existsSync(skillFile)) {
    errors.push(`${dirName}: falta SKILL.md`);
    continue;
  }

  const markdown = readFileSync(skillFile, "utf8");
  const frontmatter = parseFrontmatter(markdown);

  if (!frontmatter) {
    errors.push(`${dirName}: frontmatter ausente o inválido`);
    continue;
  }

  const name = frontmatter.name;
  const description = frontmatter.description;
  const metadata = frontmatter.metadata || {};
  const lineCount = markdown.split(/\r?\n/).length;
  const seen = new Set();

  if (!name) {
    errors.push(`${dirName}: falta name en frontmatter`);
  } else if (name !== dirName) {
    errors.push(`${dirName}: name "${name}" no coincide con la carpeta`);
  } else if (names.has(name)) {
    errors.push(`${dirName}: name duplicado "${name}"`);
  } else {
    names.add(name);
  }

  if (!description || typeof description !== "string") {
    errors.push(`${dirName}: falta description`);
  } else {
    if (description.length < 30) {
      errors.push(`${dirName}: description demasiado corta (${description.length})`);
    }
    if (description.length > 600) {
      warnings.push(`${dirName}: description larga (${description.length} caracteres)`);
    }
    if (!/use when|usar cuando|cuando/i.test(description)) {
      warnings.push(`${dirName}: description sin disparador ("Use when" / "cuando")`);
    }
  }

  for (const key of ["author", "version", "language"]) {
    if (!metadata[key]) warnings.push(`${dirName}: metadata.${key} ausente`);
  }

  if (lineCount > 150) warnings.push(`${dirName}: SKILL.md largo (${lineCount} líneas, máx 150)`);

  checkLinks(dirName, skillDir, markdown, seen);
  checkReferenceUsage(dirName, skillDir, seen);

  skills.push({
    name: name || dirName,
    descriptionLength: description ? description.length : 0,
    lines: lineCount,
  });
}

const readmePath = join(ROOT, "README.md");
if (existsSync(readmePath)) {
  const readme = readFileSync(readmePath, "utf8");
  for (const skill of skills) {
    if (!readme.includes(skill.name)) {
      warnings.push(`README.md no menciona el skill "${skill.name}"`);
    }
  }
} else {
  warnings.push("Falta README.md en la raíz");
}

for (const required of [
    "docs/guia-completa.md",
    "docs/plan-proyecto.md",
    "docs/checklist-imprimible.md",
    "docs/biblioteca-fuentes.md",
    "docs/estandares-actuales.md",
    "docs/madurez-y-medicion.md",
    "docs/glosario.md",
    "docs/fuente.md",
    "examples/tarjeta-antes-despues.html",
    "examples/formulario-accesible.html",
    "examples/tokens-ejemplo.json"
  ]) {
    if (!existsSync(join(ROOT, required))) warnings.push(`Falta ${required}`);
  }

  for (const dirName of listDirs(SKILLS_DIR)) {
    const fuentesPath = join(SKILLS_DIR, dirName, "references", "fuentes.md");
    if (!existsSync(fuentesPath)) {
      warnings.push(`${dirName}: falta references/fuentes.md`);
    }
  }

console.log("");
console.log("UI Design Craft — validación de skills");
console.log("=======================================");
for (const skill of skills) {
  console.log(`  ${skill.name.padEnd(26)} ${String(skill.lines).padStart(3)} líneas  desc ${String(skill.descriptionLength).padStart(3)}`);
}
console.log("");
console.log(`Skills: ${skills.length} · Errores: ${errors.length} · Avisos: ${warnings.length}`);

if (warnings.length) {
  console.log("\nAvisos:");
  for (const warning of warnings) console.log(`  - ${warning}`);
}

if (errors.length) {
  console.log("\nErrores:");
  for (const error of errors) console.log(`  - ${error}`);
  process.exit(1);
}

console.log("\nTodo en orden.\n");
