---
name: design-research-and-metrics
description: >-
  Plan research and measure design outcomes with usability tests, analytics, and
  experiments. Use when deciding what to build, validating a redesign, choosing
  metrics, designing an A/B test, or turning qualitative findings into
  decisions. Spanish triggers: research, investigación, métricas, KPI, A/B test,
  usabilidad, entrevistas, encuestas, analítica, HEART, medición.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Design Research and Metrics

Sin evidencia, el diseño es opinión. Pero la evidencia no es solo un número: una entrevista de cinco personas puede cambiar una decisión más que un dashboard lleno de vanity metrics.

## Cuándo usarlo

- Hay que decidir qué problema resolver primero.
- Se quiere validar un rediseño antes o después de lanzarlo.
- No está claro qué métrica importa.
- Hay que diseñar un test de usabilidad o una encuesta.
- Se planea un A/B test y no se sabe si la muestra alcanza.
- Se necesita traducir hallazgos cualitativos en decisiones.

## Métodos

| Método | Responde | Muestra típica | Cuidado |
|---|---|---|---|
| Entrevistas | Por qué, contexto, lenguaje | 5-10 | No generalices |
| Test de usabilidad | ¿Pueden completar la tarea? | 5-8 por ronda | Tareas reales, no guiadas |
| Encuesta | Frecuencia, preferencia, satisfacción | Depende del segmento | Diseño de pregunta |
| Analítica | Qué hacen, dónde abandonan | Toda la población | Correlación ≠ causa |
| A/B test | ¿Qué variante funciona mejor? | Cálculo de poder | Una hipótesis, una métrica |
| Revisión heurística | Problemas conocidos | 1-3 expertos | No reemplaza usuarios |
| Investigación de campo | Contexto real de uso | 3-10 | Costosa |

## Test de usabilidad

- 5-8 participantes por ronda suelen encontrar la mayoría de los problemas graves, no todos.
- Escribí tareas reales: “Comprá un jabón de lavanda y hacelo llegar a tu casa”.
- No guíes: “¿Qué harías ahora?”.
- Medí éxito, tiempo, errores y satisfacción.
- Grabá y anotá citas textuales.
- Separás observación de interpretación.
- Cerrá con una lista de hallazgos priorizados.

## Métricas

### Leading

- Puntaje de rúbrica de diseño.
- Consistencia de tokens y espaciado.
- Tiempo hasta el precio o el CTA.
- Errores de formulario por campo.
- Tasa de éxito en tareas.
- Core Web Vitals.

### Lagging

- Conversión.
- Abandono de carrito y checkout.
- Ticket promedio.
- Retención.
- NPS o CSAT (con cautela).
- Ingresos por visitante.

### HEART (Google)

| Dimensión | Ejemplo |
|---|---|
| Happiness | Satisfacción, CSAT |
| Engagement | Acciones clave por sesión |
| Adoption | Nuevos usuarios que usan la función |
| Retention | Vuelven a usarla |
| Task success | Tasa de éxito, tiempo, errores |

HEART ayuda a elegir métricas por objetivo, no a copiar un dashboard.

## Experimentos

1. **Hipótesis:** “Si mostramos el costo de envío en la ficha, entonces menos usuarios abandonan el checkout, porque la sorpresa de costo es una causa de abandono”.
2. **Métrica primaria:** una sola. Ejemplo: finalización de compra.
3. **Métricas guardrail:** margen, tiempo de carga, quejas, accesibilidad.
4. **Unidad:** usuario o sesión, definida antes.
5. **Duración:** al menos un ciclo de negocio completo; no cortes al primer resultado positivo.
6. **Poder:** calculá la muestra antes de empezar. Si no alcanza, no hagas A/B.
7. **Significancia:** no interpretes p-values sin contexto; reportá intervalo de confianza y tamaño del efecto.
8. **Ética:** consentimiento, privacidad y no dark patterns.

## Research cualitativo

- Entrevistá personas del segmento real, no solo al equipo.
- Preguntá por comportamiento pasado, no por intención futura.
- Evitá preguntas que sugieren la respuesta.
- Codificá hallazgos en temas, no en anécdotas aisladas.
- Guardá citas y evidencia.
- Triangular con datos cuantitativos.

## Plan de medición

```md
## Objetivo
Reducir el abandono en el paso de pago.

## Hipótesis
Mostrar el costo de envío antes del pago reduce el abandono.

## Métrica primaria
Finalización de compra. **Guardrails:** margen, LCP, quejas.

## Diseño
A/B 50/50, 2 semanas. **Eventos:** checkout_started, purchase.

## Decisión
Si mejora ≥ 2 pp con IC 95 % y guardrails estables, adoptar.
```

## Errores comunes

| Error | Consecuencia | Fix |
|---|---|---|
| “A los usuarios les gusta” | Opinión disfrazada | Evidencia y muestra |
| Una sola métrica | Optimización local | Métrica primaria + guardrails |
| Cortar el test antes | Falso positivo | Duración y poder definidos |
| Muestra insuficiente | Ruido | Calcular poder |
| Encuesta sesgada | Dato inútil | Preguntas neutrales |
| Test guiado | No valida nada | Tareas reales |
| Confundir correlación | Mala decisión | Experimento o causalidad |
| Ignorar accesibilidad | Excluye usuarios | Incluir en research |

## Contrato de salida

- **Pregunta:** qué decisión hay que tomar.
- **Método:** por qué ese y no otro.
- **Evidencia:** hallazgos, citas y datos.
- **Limitaciones:** muestra, sesgo, duración.
- **Recomendación:** decisión y próximo experimento.

## Referencias

- [Métricas y pruebas](references/metricas-y-pruebas.md)
- [Fuentes y estándares](references/fuentes.md)
