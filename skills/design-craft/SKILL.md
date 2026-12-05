---
name: design-craft
description: >-
  Entry point for designing or auditing product UI. Use when a task involves
  product cards, e-commerce listings, visual hierarchy, spacing, alignment,
  color, typography, or design quality. Spanish triggers: diseño de producto,
  tarjeta, listado, jerarquía, espaciado, alineación, tipografía, auditoría de diseño.
metadata:
  author: ui-design-craft
  version: "1.0.0"
  language: es
---

# Design Craft

Punto de entrada para diseñar, construir o auditar interfaces de producto. Aplica una disciplina única: **una base desaturada, un acento escaso, todo alineado a la izquierda y el precio como protagonista**.

## Cuándo usarlo

- El usuario pide mejorar una tarjeta, un listado o una pantalla de producto.
- Hay que auditar jerarquía, espaciado, alineación, color o tipografía.
- El resultado se ve "desordenado" o "genérico" y no se sabe por qué.
- Se necesita una decisión de diseño justificada, no una opinión.

## Enrutamiento

| Si el problema es... | Usar |
|---|---|
| La tarjeta completa o su contenido | `product-card-design` |
| Texto centrado, ejes, contenedores | `alignment-and-centering` |
| Distancias, grupos, escala | `spacing-and-grouping` |
| El precio no destaca | `visual-hierarchy` |
| Paleta, saturación, fondos | `color-and-saturation` |
| Familias, pesos, mayúsculas | `typography-spanish` |
| Auditoría integral con puntaje | `design-critique` |
| Calidad percibida y diferenciación | `design-positioning` |

Si no hay skills especializados instalados, aplicá igual las reglas duras de abajo y usá `references/reglas-duras.md`.

## Reglas duras

1. **Multilínea a la izquierda.** Nunca centres un texto que pueda partirse en dos líneas.
2. **Centrado de una línea.** Solo títulos cortos, precios aislados, botones y badges.
3. **Grupos por proximidad.** Nombre + categoría; precio + cuotas.
4. **Distancias jerárquicas.** Entre grupos > dentro del grupo; al CTA > entre grupos.
5. **Precio dominante.** Al menos dos ventajas: tamaño + peso, o tamaño + contraste.
6. **Letra chica fuera.** Términos, especificaciones y descripciones largas van a la ficha.
7. **Color por capas.** Base desaturada 60 %, superficies 30 %, acento 10 %.
8. **Dos tipografías máximo.** La segunda solo para display o logo.
9. **Sentence case.** En español no se usa Title Case en subtítulos, labels ni botones.
10. **Tarjeta mínima.** Imagen, nombre (máx. 2 líneas), precio y botón.

## Flujo

1. **Identificá la tarea.** ¿Construir, corregir o auditar? ¿Cuál es el dato principal?
2. **Inventariá.** Listá cada elemento visible y su función. Todo lo que no ayuda a decidir es candidato a salir.
3. **Agrupá.** Asigná cada elemento a un grupo semántico y definí distancias.
4. **Jerarquizá.** Asigná tres niveles: primario (precio/CTA), secundario (nombre), terciario (cuotas, categoría).
5. **Alineá.** Un solo eje izquierdo para el texto; el CTA comparte eje o va a todo el ancho.
6. **Verificá.** Entrecerrá los ojos y pasá a grises: la jerarquía debe sobrevivir.
7. **Reportá.** Diagnóstico, cambios concretos y evidencia.

## Contrato de salida

Cuando audites o rediseñes, devolvé:

- **Diagnóstico:** qué falla y por qué, en una o dos frases.
- **Cambios:** lista numerada, cada uno con la regla que lo respalda.
- **Evidencia:** `archivo:línea`, selector o captura; no impresiones vagas.
- **Código:** diff o snippet listo para aplicar, sin reescribir toda la app.
- **Verificación:** qué chequeos pasan después del cambio.

## Límites

- No inventes métricas ni atribuyas conversión sin datos.
- No cambies la identidad de marca sin pedir permiso; aplicá las reglas dentro de la paleta y tipografía existentes.
- Si una excepción está justificada por la marca, documentala y no la presentes como regla general.

## Referencias

- [Mapa de skills](references/mapa-de-skills.md)
- [Reglas duras verificables](references/reglas-duras.md)
