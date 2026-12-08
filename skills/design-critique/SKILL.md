---
name: design-critique
description: >-
  Audit a UI screen or product card and produce a severity-ranked design
  critique. Use when asked to review a UI, find design problems, score design
  quality, or verify a redesign. Spanish triggers: auditar diseño, crítica de
  diseño, revisar UI, revisar pantalla, puntaje de diseño, antes y después.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Design Critique

Una auditoría no es una lista de gustos. Es evidencia, severidad y un fix concreto por hallazgo.

## Cuándo usarlo

- Revisar una pantalla, un listado o una tarjeta.
- Comparar antes/después de un rediseño.
- Priorizar qué corregir primero.
- Verificar que un cambio no rompió otra regla.

## Severidades

| Severidad | Criterio | Acción |
|---|---|---|
| **Bloqueante** | Impide decidir o leer: texto multilínea centrado, precio invisible, CTA ausente | Corregir antes de publicar |
| **Mayor** | Degrada claramente: grupos rotos, acento ubicuo, 3+ badges | Corregir en el ciclo actual |
| **Menor** | Pulido: un valor fuera de escala, peso dudoso, microcopy | Backlog |

## Rúbrica (0-2 por área)

| Área | 0 | 1 | 2 |
|---|---|---|---|
| Alineación | Multilínea centrado | Mixto | Ejes claros |
| Agrupación | Sin proximidad | Parcial | Grupos y distancias jerárquicas |
| Jerarquía | Todo igual | Precio a medias | Precio con 2+ ventajas |
| Color | Fondos saturados | Acento excesivo | 60-30-10 |
| Tipografía | 3+ familias / Title Case | Roles difusos | Máx. 2 y sentence case |
| Contenido | Sobrecargado | Ruido menor | Mínimo necesario |
| Posicionamiento | Contradictorio | Genérico | Idea clara y disciplinada |

**Total:** 0-14. 12-14 listo; 9-11 ajustes; 5-8 rehacer; 0-4 no publicar.

## Gates que bloquean

La rúbrica mide craft, pero hay dos puertas que pueden bloquear aunque el puntaje sea alto:

| Gate | Bloqueante si... |
|---|---|
| **Accesibilidad** | El flujo principal no se completa con teclado; contraste < AA; label ausente; foco invisible; error sin explicación; no funciona a 320 px |
| **Performance** | LCP > 4 s, INP > 500 ms o CLS > 0.25 en field data; imágenes sin dimensiones; lazy en la imagen LCP |
| **Contenido** | Precio, costo de envío o CTA ausentes o contradictorios |
| **Legal/confianza** | Cobro sin confirmación; costos ocultos; dark patterns |

Un gate bloqueante se reporta antes que cualquier detalle de pulido.

## Auditoría ampliada

- [ ] Teclado: recorrido completo y foco visible.
- [ ] Lector de pantalla en el flujo principal.
- [ ] 320 px y zoom 400 %.
- [ ] Contraste medido en texto, UI y foco.
- [ ] Formularios: envío vacío, error y autofill.
- [ ] Imágenes: dimensiones, `alt` y LCP.
- [ ] Modo oscuro, si existe.
- [ ] Estados vacío, cargando y error.
- [ ] CWV de field data o Lighthouse como diagnóstico.

Detalle: instalá el skill `accessibility-wcag` y usá su checklist WCAG 2.2 AA. No enlaces fuera de la carpeta del skill.

## Proceso

1. **Contexto.** ¿Qué vende la pantalla y cuál es la acción principal? Sin esto no hay jerarquía posible.
2. **Inventario.** Listá cada elemento visible y su función.
3. **Evidencia.** Captura, DOM, CSS computado o `archivo:línea`. No audites de memoria.
4. **Hallazgos.** Cada uno con regla, severidad y ubicación.
5. **Fixes.** El cambio mínimo que resuelve la causa, no el síntoma.
6. **Verificación.** Repetir las pruebas: ojos entrecerrados, grises, borde izquierdo, proximidad.
7. **Puntaje.** Aplicar la rúbrica antes y después.

## Formato de salida

```md
## Veredicto
[1-2 frases: qué funciona, qué falla y cuál es la causa raíz.]

## Puntaje
Antes: X/14 · Después: Y/14

## Hallazgos
### [Bloqueante] Texto centrado en nombre de producto
- Ubicación: `src/components/ProductCard.jsx:42`
- Regla: texto multilínea a la izquierda.
- Fix: `text-align: left` + `line-clamp: 2`.

### [Mayor] Precio del mismo tamaño que el nombre
- Ubicación: `.price` en `styles.css:88`
- Regla: precio con dos ventajas.
- Fix: `font-size: 26px; font-weight: 700`.

## Cambios aplicados
1. ...
2. ...

## Verificación
- [ ] Precio dominante en grises
- [ ] Sin texto multilínea centrado
- [ ] Grupos con distancias jerárquicas
- [ ] Acento ≤ 10 %
```

## Reglas de la crítica

- **No audites sin contexto.** Una tarjeta puede ser deliberadamente sobria o deliberadamente estridente; preguntá o inferí del brief.
- **Una causa raíz por hallazgo.** "Se ve mal" no es un hallazgo.
- **Severidad antes que cantidad.** Cinco menores no equivalen a un bloqueante.
- **Fix mínimo.** No reescribas la app para alinear un texto.
- **No confundas gusto con regla.** Si es preferencia, decilo como preferencia.
- **Medí el después.** Una auditoría sin reauditoría es una opinión.

## Referencias

- [Rúbrica detallada](references/rubrica.md)
- [Reporte de ejemplo](references/reporte-ejemplo.md)
- [Fuentes y estándares](references/fuentes.md)
