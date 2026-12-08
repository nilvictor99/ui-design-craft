# Plan de proyecto: UI Design Craft

## Resumen ejecutivo

Convertir las siete guías de diseño de `docs/fuente.txt` en una colección de **21 skills instalables** para agentes de IA, con reglas verificables, ejemplos antes/después, estándares actuales y un sistema de auditoría. El objetivo es mejorar dos resultados concretos:

1. **Rendimiento de diseño:** que las interfaces se construyan bien desde el primer intento y que las auditorías detecten problemas con evidencia.
2. **Posicionamiento:** que la disciplina visual —consistencia, jerarquía, contención— comunique calidad y diferencie la marca, en lugar de competir por saturación.

La v2 amplía el alcance de la v1 (craft visual) añadiendo: **accesibilidad WCAG 2.2 AA, responsive, design tokens, temas, imágenes y performance, formularios, navegación, ficha de producto, checkout, movimiento, contenido, investigación y métricas**.

---

## Problema

Las guías existen como texto lineal (`docs/fuente.txt`). Un agente puede leerlas, pero no tiene:
- Un flujo obligatorio de aplicación
- Criterios de aceptación binarios
- Ejemplos que le impidan volver a los defaults: texto centrado, spacing arbitrario, precios que no destacan, fondos saturados y tarjetas sobrecargadas

La v1 resolvía el craft visual. La v2 resuelve además los problemas que aparecen cuando la interfaz se lleva a producción.

---

## Objetivos

| ID | Objetivo | Criterio de aceptación |
|---|---|---|
| O1 | Empaquetar el conocimiento en skills autocontenidos y descubribles | `npx skills add . --list` detecta 21 skills |
| O2 | Convertir cada regla en chequeo binario o decisión con justificación | Checklist imprimible con 140+ checks |
| O3 | Proveer ejemplos que muestren antiejemplo + fix, no solo resultado final | `examples/tarjeta-antes-despues.html` renderizable |
| O4 | Medir la mejora con rúbrica reproducible antes/después | Puntaje 0-14 + gates bloqueantes |
| O5 | Alinear con estándares actuales | WCAG 2.2 AA, Core Web Vitals, DTCG Format 2025.10 |
| O6 | Dejar el proyecto listo para instalar y contribuir | CI pasa, `npm run validate` sin errores |

---

## Audiencia

- Agentes de IA que generan o revisan UI
- Diseñadores y desarrolladores front-end que usan agentes
- Equipos con catálogos, landings, e-commerce o dashboards que necesitan consistencia sin un design system completo
- Equipos que deben cumplir accesibilidad o mejorar performance sin perder calidad visual

---

## Alcance v2

### Dentro (21 skills)

| Categoría | Skills |
|---|---|
| **Núcleo** | `design-craft`, `design-critique`, `design-positioning` |
| **Craft visual** | `product-card-design`, `alignment-and-centering`, `spacing-and-grouping`, `visual-hierarchy`, `color-and-saturation`, `typography-spanish` |
| **Producción y flujos** | `accessibility-wcag`, `responsive-layout`, `design-tokens`, `dark-mode-and-theming`, `imagery-and-media`, `forms-and-validation`, `navigation-and-search`, `product-detail-page`, `cart-and-checkout`, `motion-and-feedback`, `content-and-microcopy`, `design-research-and-metrics` |

### Fuera

- SEO técnico, contenidos y palabras clave
- Implementación específica de un framework (React, Vue, etc.)
- Pasarela de pago y backend de checkout
- Certificación legal de accesibilidad
- Investigación de mercado profunda o branding completo
- Analítica de negocio completa

---

## Modelo de calidad

### Rúbrica de craft (0-14)

7 áreas, 0-2 puntos por área:

| Área | 0 (Mal) | 1 (Regular) | 2 (Bien) |
|---|---|---|---|
| Alineación | Texto multilínea centrado | Mixto | Todo a la izquierda con ejes claros |
| Agrupación | Sin lógica de proximidad | Parcial | Grupos claros y distancias jerárquicas |
| Jerarquía | Todo pesa igual | Precio destaca a medias | Precio con 2+ ventajas y orden evidente |
| Color | Fondos saturados y acento ubicuo | Base aceptable con exceso de acento | 60-30-10 y superficies por luminosidad |
| Tipografía | 3+ familias o Title Case | 2 familias con roles difusos | Máx. 2 familias y sentence case |
| Contenido | Tarjeta sobrecargada | Contenido mínimo con ruido | Solo lo necesario para decidir |
| Posicionamiento | Ruido y contradicción de marca | Correcto pero genérico | Una idea clara, un acento, disciplina |

**Lectura:** 12-14 listo · 9-11 ajustes · 5-8 rehacer · 0-4 no publicar

### Gates bloqueantes

| Gate | Bloquea si... |
|---|---|
| **Accesibilidad** | Flujo principal no operable con teclado; contraste < AA; labels ausentes; foco invisible; 320 px roto |
| **Performance** | LCP > 4 s, INP > 500 ms o CLS > 0.25 en field data |
| **Contenido** | Precio, envío o CTA ausentes o contradictorios |
| **Confianza** | Costos ocultos, cobro sin confirmación o dark patterns |

> Un gate bloqueante se resuelve **antes** de discutir pulido.

---

## Fases de ejecución

### Fase 0 — Fundaciones (1 día)
- [ ] Definir fuente de verdad (`docs/guia-completa.md`)
- [ ] Acordar idioma, tono y formato de skill
- [ ] Crear estructura del repo y validador (`scripts/validate-skills.mjs`)
- **Aceptación:** `npm run validate` pasa y `npx skills add . --list` detecta los skills

### Fase 1 — Skills núcleo (2-3 días)
- [ ] `design-craft` (enrutador + reglas duras)
- [ ] `design-critique` (auditoría con severidades, rúbrica, gates)
- [ ] `product-card-design` (anatomía y contenido)
- [ ] Referencias y reglas duras compartidas (`design-craft/references/reglas-duras.md`)
- **Aceptación:** Una tarjeta de ejemplo se audita y corrige usando solo estos 3 skills

### Fase 2 — Skills de craft visual (3-4 días)
- [ ] `alignment-and-centering`
- [ ] `spacing-and-grouping`
- [ ] `visual-hierarchy`
- [ ] `color-and-saturation`
- [ ] `typography-spanish`
- [ ] Cada uno con antiejemplo, fix y checklist propia
- **Aceptación:** Cada skill resuelve su tema sin depender de otro; sin enlaces fuera de su carpeta

### Fase 3 — Producción y flujos completos (5-7 días)
- [ ] `accessibility-wcag`
- [ ] `responsive-layout`
- [ ] `design-tokens`
- [ ] `dark-mode-and-theming`
- [ ] `imagery-and-media`
- [ ] `forms-and-validation`
- [ ] `navigation-and-search`
- [ ] `product-detail-page`
- [ ] `cart-and-checkout`
- [ ] `motion-and-feedback`
- [ ] `content-and-microcopy`
- [ ] `design-research-and-metrics`
- [ ] Biblioteca de fuentes (`docs/biblioteca-fuentes.md`) y estándares (`docs/estandares-actuales.md`)
- **Aceptación:** Cada skill nuevo tiene SKILL.md, ≥1 referencia propia, `references/fuentes.md` y checklist

### Fase 4 — Medición en proyecto real (1 semana)
- [ ] Línea base: auditar 20 tarjetas y un flujo de compra
- [ ] Aplicar fixes con los skills
- [ ] Reauditar con la misma rúbrica y gates
- [ ] Medir CWV y accesibilidad
- **Aceptación:** Mejora documentada del puntaje, del tiempo hasta el precio y de los gates

### Fase 5 — Publicación y gobernanza (continuo)
- [ ] README, licencia, CI, versionado SemVer
- [ ] Instalación global y uso en proyectos
- [ ] Revisión trimestral de reglas y semestral de fuentes

---

## KPIs

### Leading (se miden en días — señal temprana)

| KPI | Meta |
|---|---|
| Puntaje de rúbrica (0-14) por pantalla/lote | ≥ 12 |
| % tarjetas sin texto multilínea centrado | 100% |
| Consistencia de espaciado (% múltiplos de unidad base) | ≥ 95% |
| Tiempo hasta el precio (segundos) | ≤ 2 s |
| Claridad del CTA (identificación en < 2 s) | Sí/No binario |
| Errores de formulario por campo | 0 |
| Cobertura de tokens (% componentes sin hex/px crudos) | ≥ 90% |
| Hallazgos de accesibilidad por release | 0 críticos |

### Lagging (se miden en semanas — requieren A/B o analítica)

- Tasa de conversión del listado y de la ficha
- Abandono por paso del checkout
- CTR del CTA de tarjeta
- Rebote y profundidad de scroll
- Ticket promedio
- CSAT / NPS

> **Regla:** No atribuir conversión al rediseño sin un A/B test o comparación antes/después con muestra suficiente. Los KPIs leading son la señal temprana.

---

## Gobernanza

| Aspecto | Regla |
|---|---|
| **Fuente de verdad** | `docs/guia-completa.md`. Un cambio de regla se refleja en el skill correspondiente y en el checklist |
| **Estándares** | `docs/estandares-actuales.md` y `docs/biblioteca-fuentes.md` |
| **Versionado** | SemVer. Cambio de regla = minor; corrección = patch; cambio incompatible de flujo = major |
| **Contribución** | Nueva skill solo si cubre tema no solapado y tiene antiejemplo, fix y validación |
| **Revisión** | Trimestral de reglas; semestral de fuentes y estándares |

---

## Riesgos y mitigación

| Riesgo | Mitigación |
|---|---|
| Skills que se pisan entre sí | Mapa de responsabilidades y enrutamiento en `design-craft` |
| Reglas rígidas que rompen marcas | Excepciones explícitas y criterio de "una línea" |
| Ejemplos que envejecen | Ejemplo renderizable y revisión trimestral |
| Métricas vanity | KPIs leading + A/B para lagging |
| Deriva de formato | Validador en CI (`npm run validate`) |
| Fuentes desactualizadas | Biblioteca con fecha y revisión semestral |
| Accesibilidad como checkbox | Gates bloqueantes y pruebas manuales |
| Performance de laboratorio | Field data como decisión |

---

## Primeros 30 / 60 / 90 días

| Horizonte | Entregable |
|---|---|
| **30 días** | Repo validado, skills núcleo usados en una pantalla real, línea base medida |
| **60 días** | 21 skills publicados, ejemplos, guía de instalación, primer ciclo de fixes |
| **90 días** | Reauditoría con mejora documentada, decisión sobre A/B, revisión de reglas y roadmap v2.1 |

---

## Definición de terminado (DoD)

- [ ] `npm run validate` pasa sin errores
- [ ] `npx skills add . --list` muestra los 21 skills con descripciones
- [ ] Cada skill tiene frontmatter (`name`, `description`, `metadata`), flujo, reglas y ≥1 referencia
- [ ] Cada skill tiene `references/fuentes.md`
- [ ] El ejemplo bueno pasa el checklist; el malo falla en 6+ ítems
- [ ] La rúbrica se aplicó a un caso real con antes/después
- [ ] README explica instalación, uso, estructura y fuentes
- [ ] CI (GitHub Actions) ejecuta validación en cada PR
- [ ] `.gitignore` configurado
- [ ] `CONTRIBUTING.md` con guía de contribución