---
name: accessibility-wcag
description: >-
  Audit or implement web accessibility to WCAG 2.2 level AA. Use when a UI must
  be keyboard operable, screen-reader friendly, high-contrast, zoomable, or
  legally compliant; when reviewing forms, focus, semantics, or target size.
  Spanish triggers: accesibilidad, WCAG, AA, contraste, teclado, foco, lector de
  pantalla, aria, semántica, zoom, reflow, objetivo táctil.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Accessibility WCAG

La accesibilidad no es una capa final: es una restricción de diseño. Si el flujo principal no se puede completar con teclado, con zoom o con un lector de pantalla, el diseño no está terminado.

## Cuándo usarlo

- Hay que cumplir WCAG 2.2 AA o una norma derivada.
- Un formulario, menú, modal o checkout debe funcionar con teclado.
- Hay problemas de contraste, foco, labels o mensajes de error.
- Se audita una pantalla antes de publicar.
- Se implementan componentes con `aria-*` y hay que verificar que no sobre.
- Se necesita un reporte de accesibilidad con severidades.

## Línea base

Objetivo por defecto: **WCAG 2.2 nivel AA**. No prometas conformidad legal sin auditoría completa y pruebas con personas. WCAG es el estándar técnico; la norma legal aplicable depende del país y del sector.

Los cuatro principios:

1. **Perceivable:** la información se puede percibir por más de un canal.
2. **Operable:** todo se puede operar con teclado y otros dispositivos.
3. **Understandable:** el lenguaje, los errores y el comportamiento son predecibles.
4. **Robust:** funciona con tecnologías de asistencia y navegadores actuales.

## Reglas que más se rompen

| Regla | Criterio | Fix |
|---|---|---|
| Texto de bajo contraste | 1.4.3 / 1.4.11 | Ajustar a 4.5:1 normal, 3:1 grande y componentes |
| Label ausente | 1.3.1 / 3.3.2 / 4.1.2 | `<label for>` visible; placeholder no alcanza |
| Foco invisible | 2.4.7 / 2.4.11 | `:focus-visible` con anillo y sin ocultarlo |
| Error sin explicación | 3.3.1 / 3.3.3 | Texto junto al campo + resumen de errores |
| Orden de foco ilógico | 2.4.3 | Orden del DOM = orden visual |
| Modal sin foco atrapado | 2.1.2 / 2.4.3 | Foco al diálogo, Escape, retorno al disparador |
| Solo ícono sin nombre | 1.1.1 / 4.1.2 | `aria-label` o texto visible |
| Scroll horizontal a 320 px | 1.4.10 | Layout fluido, sin anchos fijos |
| Objetivo táctil chico | 2.5.8 | Mínimo 24×24 CSS px; 44 recomendado |
| Color como único estado | 1.4.1 | Texto, ícono o patrón además del color |

## Checklist AA imprescindible

- [ ] HTML semántico: `header`, `nav`, `main`, `footer`, `button`, `a`, listas y tablas.
- [ ] Un `h1` por página y jerarquía de encabezados sin saltos.
- [ ] Enlace “Saltar al contenido” como primer elemento enfocable.
- [ ] `lang="es"` en el documento; cambios de idioma con `lang`.
- [ ] Contraste de texto y componentes verificado, no estimado.
- [ ] Foco visible en todos los interactivos, incluido el contenido pegajoso.
- [ ] Teclado: Tab, Shift+Tab, Enter, Espacio, flechas y Escape según el patrón.
- [ ] Formularios: label visible, `autocomplete`, tipo e `inputmode` correctos.
- [ ] Errores: identificados, asociados al campo y con sugerencia de corrección.
- [ ] Imágenes: `alt` útil o `alt=""` si son decorativas.
- [ ] Videos: subtítulos, transcripción y controles accesibles.
- [ ] Sin movimiento que parpadee más de tres veces por segundo.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Reflow a 320 CSS px y zoom 400 % sin pérdida de contenido.
- [ ] Text spacing: line-height 1.5×, párrafo 2×, letra 0.12× y palabra 0.16×.
- [ ] Diálogos y menús: foco gestionado, `aria-expanded`, cierre con Escape.
- [ ] Status messages con `role="status"` o `aria-live` cuando corresponde.
- [ ] Sin trampas de teclado ni atajos de una sola tecla sin desactivación.

Detalle por criterio: [Checklist WCAG 2.2 AA](references/wcag-22-aa.md).

## Flujo de auditoría

1. **Alcance:** pantallas, flujos y componentes; excluí lo que no se puede probar.
2. **Automático:** axe DevTools, Lighthouse o pa11y para lo detectable.
3. **Manual:** teclado, foco, zoom, reflow, contraste real y texto alternativo.
4. **Lector de pantalla:** NVDA + Firefox o VoiceOver + Safari en el flujo principal.
5. **Formularios:** enviar vacío, con error, con datos inválidos y con autofill.
6. **Evidencia:** criterio, ubicación, severidad, impacto y fix.
7. **Reauditoría:** repetir el mismo recorrido y registrar el antes/después.

## Implementación

```html
<a class="skip-link" href="#contenido">Saltar al contenido</a>
<main id="contenido" tabindex="-1">...</main>
```

```css
:focus-visible {
  outline: 3px solid #1a56db;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

```html
<label for="email">Correo electrónico</label>
<input id="email" name="email" type="email" autocomplete="email"
       aria-describedby="email-error" aria-invalid="true">
<p id="email-error">Ingresá un correo con formato nombre@dominio.com.</p>
```

No agregues `role` o `aria-*` si el elemento nativo ya expone el rol. Un `<button>` no necesita `role="button"`.

## Severidades

| Severidad | Ejemplo | Acción |
|---|---|---|
| Bloqueante | No se puede completar el checkout con teclado | Corregir antes de publicar |
| Mayor | Contraste insuficiente en labels o foco invisible | Corregir en el ciclo |
| Menor | `alt` redundante o jerarquía de headings mejorable | Backlog |

## Contrato de salida

- **Alcance y método:** qué se probó y con qué herramientas.
- **Hallazgos:** criterio WCAG, ubicación, severidad e impacto.
- **Fixes:** código o instrucción concreta por hallazgo.
- **Pruebas:** teclado, lector, zoom, contraste y reflow.
- **Límites:** lo que no se pudo verificar y lo que requiere pruebas con usuarios.

## Referencias

- [Checklist WCAG 2.2 AA](references/wcag-22-aa.md)
- [Pruebas manuales](references/pruebas.md)
- [Fuentes y estándares](references/fuentes.md)
