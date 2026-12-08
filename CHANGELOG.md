# Changelog

## 2.0.0 — 2026-12-05

### Añadido
- 12 skills nuevos: `accessibility-wcag`, `responsive-layout`, `design-tokens`, `dark-mode-and-theming`, `imagery-and-media`, `forms-and-validation`, `navigation-and-search`, `product-detail-page`, `cart-and-checkout`, `motion-and-feedback`, `content-and-microcopy`, `design-research-and-metrics`.
- Cada skill con `references/fuentes.md` (normativo, investigación, sistemas, educación).
- Biblioteca central `docs/biblioteca-fuentes.md` con etiquetas por tipo.
- Estándares actuales `docs/estandares-actuales.md`: WCAG 2.2 AA, Core Web Vitals, DTCG, HTML/CSS, ISO.
- Modelo de madurez y medición `docs/madurez-y-medicion.md`: niveles 0-4, KPIs, plan de medición, A/B rules.
- Glosario `docs/glosario.md` con 60+ términos.
- Guía completa expandida a 20 secciones (accesibilidad, responsive, tokens, temas, imágenes, formularios, navegación, PDP, checkout, movimiento, contenido, research, estándares).
- Checklist imprimible expandido a ~140 checks con gates de accesibilidad, performance, contenido y confianza.
- Plan de proyecto actualizado con 21 skills, fases, KPIs leading/lagging, riesgos.
- Ejemplos: `examples/formulario-accesible.html`, `examples/tokens-ejemplo.json`.
- Validador: umbral de línea a 150, nuevos archivos requeridos.

### Cambiado
- `design-craft`: reglas duras expandidas (accesibilidad, performance, tokens, reflow, motion).
- `design-critique`: gates bloqueantes (accesibilidad, performance, contenido, confianza) y auditoría ampliada.
- `design-positioning`: framework 6 casillas, investigación de marca, señales por canal.
- Todos los skills v1: versión 2.0.0, secciones de estándares, fuentes y mejoras menores.
- `package.json`: versión 2.0.0, descripción y keywords actualizadas.

### Eliminado
- Referencias externas en SKILL.md (validador lo prohíbe).

## 1.0.0 — 2026-12-05

- Creación de la colección `ui-design-craft`.
- 9 skills: orquestador, tarjeta de producto, alineación, espaciado, jerarquía, color, tipografía, crítica y posicionamiento.
- Guía completa, checklist imprimible y plan de proyecto.
- Ejemplo HTML antes/después, auditoría de ejemplo y prompts.
- Validador de skills y workflow de CI.