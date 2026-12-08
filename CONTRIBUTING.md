# Guía de contribución

Gracias por contribuir a **UI Design Craft**. Esta guía explica cómo proponer cambios, añadir skills y mantener la calidad del proyecto.

---

## Cómo contribuir

### 1. Reportar un problema o proponer una mejora

- Abre un **Issue** en GitHub
- Usa la plantilla correspondiente (Bug, Feature, Docs)
- Sé específico: qué skill, qué regla, qué ejemplo

### 2. Proponer una nueva skill

Una nueva skill se acepta solo si:

1. **Cubre un tema no solapado** con las 21 skills existentes
2. **Tiene antiejemplo + fix** (no solo el resultado final)
3. **Incluye validación** (checklist binario o criterio de decisión)
4. **Tiene `references/fuentes.md`** con fuentes verificables y fechadas
5. **Pasa el validador** (`npm run validate`)

Estructura obligatoria:
```
skills/nueva-skill/
├── SKILL.md              # Frontmatter + flujo + reglas (< 150 líneas)
└── references/
    ├── fuentes.md        # Fuentes normativas, investigación, educación
    └── *.md              # Referencias técnicas propias
```

### 3. Modificar una skill existente

- Cambia solo lo necesario
- Actualiza `references/fuentes.md` si cambias la base normativa
- Ejecuta `npm run validate` antes de abrir PR
- Si es cambio de regla → version bump **minor**
- Si es corrección → version bump **patch**
- Si rompe el flujo de un agente → version bump **major**

---

## Estándares de contenido

### Idioma y tono

- **Español neutro** con voseo moderado (igual que el texto fuente)
- Nombres de skills, archivos y claves técnicas en **kebab-case inglés**
- Términos de UI estándar en inglés: `badge`, `CTA`, `layout`, `sentence case`

### Formato de skill (`SKILL.md`)

```yaml
---
name: nombre-del-skill        # Igual que la carpeta
description: >-
  Qué hace y cuándo usarlo. Incluir disparadores en español e inglés.
metadata:
  author: ui-design-craft
  version: "1.0.0"
  language: es
---
```

- **Menos de 150 líneas** (el detalle va en `references/`)
- Enlaces a referencias **siempre relativos**: `references/archivo.md`
- **No referenciar archivos fuera de la carpeta del skill** (instalación aislada)

### Reglas de contenido

- Toda recomendación: **qué está mal → por qué → cómo corregirlo**
- Ejemplos: **antiejemplo + fix** (no solo el resultado)
- No duplicar la guía completa; cada skill cubre su tema
- No inventar APIs, métricas ni estándares
- Si agregas accesibilidad o performance, márcalo como **extensión**

---

## Validación local

Antes de hacer commit:

```bash
# Instalar dependencias
npm ci

# Validar estructura, frontmatter, enlaces, referencias
npm run validate

# Verificar que se detectan todas las skills
npx skills add . --list
```

El validador comprueba:
- Frontmatter válido con `name`, `description`, `metadata`
- `name` = nombre de carpeta
- Descripción ≥ 30 chars con disparador ("Use when" / "cuando")
- `SKILL.md` ≤ 150 líneas
- Enlaces relativos a `references/` (nada fuera del skill)
- Referencias enlazadas (no huérfanas)
- Archivos requeridos en raíz (`docs/guia-completa.md`, etc.)
- Cada skill tiene `references/fuentes.md`

---

## Versionado

Usamos **SemVer** en `package.json` y etiquetas git:

| Tipo de cambio | Version bump | Ejemplo |
|---|---|---|
| Corrección (typo, enlace roto, aclaración) | **patch** | 2.0.0 → 2.0.1 |
| Nueva regla, checklist, referencia, skill | **minor** | 2.0.0 → 2.1.0 |
| Cambio incompatible de flujo/frontmatter | **major** | 2.0.0 → 3.0.0 |

Etiquetas: `v2.0.1`, `v2.1.0`, `v3.0.0`

---

## Flujo de Pull Request

1. Fork → rama `feature/nombre` o `fix/nombre`
2. Cambios mínimos y atómicos (un tema por PR)
3. `npm run validate` pasa
4. Abre PR contra `main`
5. CI ejecuta validación automáticamente
6. Revisión: al menos 1 aprobado
7. Merge squash → se genera etiqueta si hay version bump

---

## Revisión periódica (gobernanza)

| Qué | Cuándo | Quién |
|---|---|---|
| Reglas de skills | Trimestral | Maintainers |
| Fuentes y estándares | Semestral | Maintainers |
| Ejemplos renderizables | Trimestral | Maintainers |
| Dependencias (Node, skills CLI) | Mensual | Dependabot |

---

## Código de conducta

Este proyecto sigue el [Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/). Al participar, te comprometes a respetarlo.

---

## Licencia

Al contribuir, aceptas que tu aporte se distribuya bajo la misma licencia del proyecto: **MIT** (ver `LICENSE`).