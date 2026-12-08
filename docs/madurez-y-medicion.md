# Madurez y medición

Modelo para saber dónde está un producto y qué medir después. No es una certificación: es una guía de priorización.

## 1. Modelo de madurez (0-4)

| Nivel | Nombre | Señal |
|---|---|---|
| 0 | Ad hoc | Valores y decisiones improvisadas; sin criterios |
| 1 | Consistente | Reglas básicas documentadas; todavía hay excepciones |
| 2 | Sistematizado | Tokens, componentes y checklists; auditorías periódicas |
| 3 | Medido | Métricas leading/lagging; experimentos; accesibilidad verificada |
| 4 | Optimizado | Mejora continua; gobernanza; research y performance en el ciclo |

### Dimensiones

| Dimensión | 0-1 | 2 | 3-4 |
|---|---|---|---|
| **Accesibilidad** | Se revisa al final, si hay tiempo | Checklist AA en el ciclo | Auditoría con usuarios y monitoreo |
| **Responsive** | Se prueba en un móvil | Matriz de viewports y zoom | Container queries y pruebas continuas |
| **Tokens** | Hex y px dispersos | Semántica y temas | Gobernanza, versionado y migración |
| **Contenido** | Textos por pantalla | Glosario y guías | Content design en el flujo |
| **Research** | Opiniones | Tests de usabilidad | Mixed methods y experimentos |
| **Performance** | Lighthouse ocasional | Presupuesto y CWV | Field data y monitoreo |
| **Posicionamiento** | Eslogan | Atributos traducidos a UI | Consistencia en todos los canales |

## 2. Diagnóstico rápido

Puntuá cada dimensión de 0 a 4. El puntaje total no es lo importante: lo importante es la dimensión más baja, porque suele arrastrar al resto.

```text
Accesibilidad      [ ] 0  [ ] 1  [ ] 2  [ ] 3  [ ] 4
Responsive         [ ] 0  [ ] 1  [ ] 2  [ ] 3  [ ] 4
Tokens             [ ] 0  [ ] 1  [ ] 2  [ ] 3  [ ] 4
Contenido          [ ] 0  [ ] 1  [ ] 2  [ ] 3  [ ] 4
Research           [ ] 0  [ ] 1  [ ] 2  [ ] 3  [ ] 4
Performance        [ ] 0  [ ] 1  [ ] 2  [ ] 3  [ ] 4
Posicionamiento    [ ] 0  [ ] 1  [ ] 2  [ ] 3  [ ] 4
```

## 3. Plan de medición

### Paso 1: objetivo

Una frase: “Reducir el abandono en el checkout móvil” o “Aumentar la percepción de calidad de la marca”.

### Paso 2: hipótesis

```text
Si [cambio], entonces [resultado], porque [mecanismo].
```

Ejemplo: “Si mostramos el costo de envío en la ficha, entonces menos usuarios abandonan el checkout, porque la sorpresa de costo es una causa de abandono”.

### Paso 3: métricas

| Tipo | Ejemplo | Cómo se mide |
|---|---|---|
| Leading | Puntaje de rúbrica, tiempo hasta el precio, errores de formulario | Auditoría o instrumentación |
| Lagging | Conversión, abandono, ticket | Analítica o experimento |
| Guardrail | Margen, LCP, quejas, accesibilidad | Monitoreo |
| Cualitativa | Citas, fricción observada | Tests o entrevistas |

### Paso 4: instrumentación

- Eventos consistentes: `product_viewed`, `add_to_cart`, `checkout_started`, `purchase`.
- Propiedades: dispositivo, país, canal, usuario nuevo/recurrente.
- Sin PII.
- Probá los eventos antes de lanzar.

### Paso 5: decisión

Definí antes qué resultado te haría adoptar, iterar o descartar.

## 4. KPIs por etapa

### Descubrimiento

- CTR de categoría.
- Búsquedas sin resultados.
- Uso de filtros.
- Tiempo hasta el primer producto visto.

### Ficha

- Tiempo hasta el precio.
- Interacción con galería y variantes.
- Añadir al carrito.
- Rebote.

### Checkout

- Abandono por paso.
- Errores por campo.
- Tiempo por paso.
- Uso de guest checkout.
- Finalización.

### Postcompra

- Devoluciones.
- CSAT.
- Contactos a soporte.
- Repetición de compra.

## 5. A/B test: reglas

- Una hipótesis, una métrica primaria.
- Guardrails definidos.
- Poder estadístico calculado antes.
- Duración mínima de un ciclo de negocio.
- Sin cambios a mitad.
- Reportá efecto, intervalo de confianza y muestra.
- Documentá resultados negativos.

## 6. Research continuo

- **Semanal:** 1-2 tests cortos o entrevistas.
- **Mensual:** revisión de embudo y errores.
- **Trimestral:** auditoría de accesibilidad y performance.
- **Semestral:** revisión de estándares y biblioteca.
- **Anual:** revisión de posicionamiento y arquitectura de información.

## 7. Cuadro de mando mínimo

| Métrica | Frecuencia | Dueño |
|---|---|---|
| LCP / INP / CLS (p75) | Semanal | Front-end |
| Errores de formulario por campo | Semanal | Producto |
| Abandono por paso | Semanal | Producto |
| Puntaje de rúbrica | Por release | Diseño |
| Hallazgos de accesibilidad | Por release | Diseño/Front-end |
| Tickets de soporte por motivo | Semanal | Soporte |
| CSAT / NPS | Mensual | Producto |

## 8. Señales de alarma

- El equipo discute gustos sin evidencia.
- Se optimiza una métrica y empeora un guardrail.
- Se declara ganador un A/B en menos de una semana.
- La accesibilidad se prueba solo al final.
- Los tokens se cambian sin documentar.
- El research no llega a decisiones.
- El posicionamiento solo vive en el eslogan.

## 9. Principio final

Medir no es coleccionar números. Es reducir incertidumbre para tomar una decisión. Si una métrica no cambia una decisión, no la midas.
