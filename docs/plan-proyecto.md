# Plan de proyecto: UI Design Craft

## Resumen ejecutivo

Convertir las siete guías de diseño de `f.txt` en una colección de skills instalable para agentes de IA, con reglas verificables, ejemplos antes/después y un sistema de auditoría. El objetivo es mejorar dos resultados concretos:

1. **Rendimiento de diseño:** que las interfaces se construyan bien desde el primer intento y que las auditorías detecten problemas con evidencia.
2. **Posicionamiento:** que la disciplina visual —consistencia, jerarquía, contención— comunique calidad y diferencie la marca, en lugar de competir por saturación.

## Problema

Las guías existen como texto lineal. Un agente puede leerlas, pero no tiene un flujo obligatorio, criterios de aceptación ni ejemplos que le impidan volver a los defaults: texto centrado, spacing arbitrario, precios que no destacan, fondos saturados y tarjetas sobrecargadas.

## Objetivos

- **O1.** Empaquetar el conocimiento en skills autocontenidos y descubribles.
- **O2.** Convertir cada regla en un chequeo binario o en una decisión con justificación.
- **O3.** Proveer ejemplos que muestren el antiejemplo y el fix, no solo el resultado final.
- **O4.** Medir la mejora con una rúbrica reproducible antes/después.
- **O5.** Dejar el proyecto listo para instalarse con `npx skills add` y para contribuir.

## Audiencia

- Agentes de IA que generan o revisan UI.
- Diseñadores y desarrolladores front-end que usan agentes.
- Equipos con catálogos, landings o e-commerce que necesitan consistencia sin un design system completo.

## Alcance

**Dentro:**

- Tarjetas de producto y listados.
- Alineación, centrado, espaciado, agrupación y jerarquía.
- Color, saturación, superficies y tipografía.
- Auditoría con severidades y rúbrica.
- Posicionamiento visual y percepción de calidad.
- Ejemplos HTML/CSS y prompts.

**Fuera:**

- SEO técnico, contenidos y palabras clave.
- Design systems completos con tokens de marca.
- Investigación de usuarios y tests de usabilidad formales.
- Implementación específica de un framework (React, Vue, etc.).

## Mapa de skills

| Skill | Responsabilidad | Entrada típica |
|---|---|---|
| `design-craft` | Enrutar y aplicar reglas duras | "Mejorá esta UI" |
| `product-card-design` | Anatomía y contenido de la tarjeta | "Rediseñá esta card" |
| `alignment-and-centering` | Ejes y texto multilínea | "Está todo centrado" |
| `spacing-and-grouping` | Proximidad y escala | "Se ve desordenado" |
| `visual-hierarchy` | Peso, tamaño y contraste | "El precio no destaca" |
| `color-and-saturation` | Paleta por capas | "La paleta grita" |
| `typography-spanish` | Familias, roles y sentence case | "Hay tres fuentes" |
| `design-critique` | Auditoría integral | "Revisá esta pantalla" |
| `design-positioning` | Calidad percibida y diferenciación | "Quiero verme premium" |

## Modelo de calidad

Rúbrica de 7 áreas, 0-2 puntos por área (máximo 14):

| Área | 0 | 1 | 2 |
|---|---|---|---|
| Alineación | Texto multilínea centrado | Mixto | Todo a la izquierda con ejes claros |
| Agrupación | Sin lógica de proximidad | Parcial | Grupos claros y distancias jerárquicas |
| Jerarquía | Todo pesa igual | Precio destaca a medias | Precio con 2+ ventajas y orden evidente |
| Color | Fondos saturados y acento ubicuo | Base aceptable con exceso de acento | 60-30-10 y superficies por luminosidad |
| Tipografía | 3+ familias o Title Case | 2 familias con roles difusos | Máx. 2 familias y sentence case |
| Contenido | Tarjeta sobrecargada | Contenido mínimo con ruido | Solo lo necesario para decidir |
| Posicionamiento | Ruido y contradicción de marca | Correcto pero genérico | Una idea clara, un acento, disciplina |

**Lectura:** 12-14 listo; 9-11 ajustes; 5-8 rehacer; 0-4 no publicar.

## Fases

### Fase 0 — Fundaciones (1 día)

- Definir fuente de verdad (`docs/guia-completa.md`).
- Acordar idioma, tono y formato de skill.
- Crear estructura del repo y validador.

**Aceptación:** `npm run validate` pasa y `npx skills add . --list` detecta los 9 skills.

### Fase 1 — Skills núcleo (2-3 días)

- `design-craft`, `design-critique`, `product-card-design`.
- Referencias y reglas duras compartidas.

**Aceptación:** una tarjeta de ejemplo se audita y se corrige usando solo estos skills.

### Fase 2 — Skills especializados (3-4 días)

- Alineación, espaciado, jerarquía, color, tipografía.
- Cada uno con antiejemplo, fix y checklist propia.

**Aceptación:** cada skill resuelve su tema sin depender de otro; sin enlaces fuera de su carpeta.

### Fase 3 — Ejemplos y posicionamiento (2 días)

- Página antes/después renderizable.
- Auditoría de ejemplo y prompts.
- `design-positioning`.

**Aceptación:** el ejemplo bueno cumple el checklist completo; el malo falla en al menos 6 ítems.

### Fase 4 — Medición (1 semana, en un proyecto real)

- Línea base: auditar 20 tarjetas existentes.
- Aplicar fixes.
- Reauditar con la misma rúbrica.

**Aceptación:** mejora documentada del puntaje y del tiempo hasta el precio.

### Fase 5 — Publicación y gobernanza (continuo)

- README, licencia, CI, versionado.
- Instalación global y uso en proyectos.
- Revisión trimestral de reglas.

## KPIs

**Leading (se miden en días):**

- Puntaje de rúbrica (0-14) por pantalla o lote de tarjetas.
- Porcentaje de tarjetas sin texto multilínea centrado.
- Consistencia de espaciado: % de valores que son múltiplos de la unidad base.
- Tiempo hasta el precio: segundos hasta encontrar el precio en una tarjeta.
- Claridad del CTA: ¿se identifica en menos de 2 segundos?

**Lagging (se miden en semanas; requieren A/B o analítica):**

- Tasa de conversión del listado y de la ficha.
- CTR del CTA de tarjeta.
- Rebote y profundidad de scroll en la sección de productos.
- Ticket promedio, si el posicionamiento premium lo justifica.

**Regla:** no atribuir conversión al rediseño sin un A/B test o una comparación antes/después con muestra suficiente. Los KPIs leading son la señal temprana.

## Gobernanza

- **Fuente de verdad:** `docs/guia-completa.md`. Un cambio de regla se refleja en el skill correspondiente y en el checklist.
- **Versionado:** SemVer. Cambios de regla = minor; correcciones = patch; cambio incompatible de flujo = major.
- **Contribución:** nueva skill solo si cubre un tema no solapado y tiene antiejemplo, fix y validación.
- **Revisión:** trimestral, con foco en reglas que generen falsos positivos.

## Riesgos y mitigación

| Riesgo | Mitigación |
|---|---|
| Skills que se pisan entre sí | Mapa de responsabilidades y enrutamiento en `design-craft` |
| Reglas rígidas que rompen marcas | Excepciones explícitas y criterio de "una línea" |
| Ejemplos que envejecen | Ejemplo renderizable y revisión trimestral |
| Métricas vanity | KPIs leading + A/B para lagging |
| Deriva de formato | Validador en CI |

## Primeros 30 / 60 / 90 días

- **30:** repo validado, skills núcleo usados en una pantalla real, línea base medida.
- **60:** los 9 skills publicados, ejemplo antes/después, guía de instalación, primer ciclo de fixes.
- **90:** reauditoría con mejora documentada, decisión sobre A/B, revisión de reglas y roadmap v1.1.

## Definición de terminado

- [ ] `npm run validate` pasa sin errores.
- [ ] `npx skills add . --list` muestra los 9 skills con descripciones.
- [ ] Cada skill tiene frontmatter, flujo, reglas duras y al menos una referencia.
- [ ] El ejemplo bueno pasa el checklist; el malo falla en 6+ ítems.
- [ ] La rúbrica se aplicó a un caso real con antes/después.
- [ ] README explica instalación, uso y estructura.
