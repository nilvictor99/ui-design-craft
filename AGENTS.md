# AGENTS.md

Instrucciones para agentes que trabajen dentro de este repo.

## Objetivo

Mantener una colección de skills de diseño de UI coherente, autocontenida y verificable. Cada skill debe poder instalarse solo y seguir siendo útil.

## Idioma

- Contenido y ejemplos en español neutro con voseo moderado, igual que el texto fuente.
- Nombres de skills, archivos y claves técnicas en kebab-case en inglés.
- Términos de UI se mantienen en inglés cuando son estándar: `badge`, `CTA`, `layout`, `sentence case`.

## Formato de skill

- Una carpeta por skill: `skills/<name>/SKILL.md`.
- Frontmatter obligatorio:

```yaml
---
name: <mismo-nombre-que-la-carpeta>
description: >-
  Qué hace y cuándo usarlo. Incluir disparadores en español e inglés.
metadata:
  author: ui-design-craft
  version: "1.0.0"
  language: es
---
```

- `SKILL.md`: menos de 150 líneas. El detalle va en `references/`.
- Enlaces a referencias siempre relativos al skill: `references/<archivo>.md`.
- No referenciar archivos fuera de la carpeta del skill: un skill se instala aislado.

## Reglas de contenido

- Toda recomendación debe ser accionable: qué está mal, por qué y cómo corregirlo.
- No duplicar la guía completa dentro de cada skill; cada uno cubre su tema.
- Los ejemplos deben incluir el antiejemplo y el fix.
- No inventar APIs, métricas ni estándares. Si se agrega accesibilidad o performance, marcarlo como extensión.

## Validación

Antes de terminar:

```bash
npm run validate
npx skills add . --list
```

El validador comprueba frontmatter, nombres, descripciones y enlaces a referencias.
