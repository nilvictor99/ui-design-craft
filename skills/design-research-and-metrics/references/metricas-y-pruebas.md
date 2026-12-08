# Métricas y pruebas

## 1. Guion de test de usabilidad

### Antes

- Definí 3-5 tareas ligadas al objetivo.
- Reclutá 5-8 personas del segmento.
- Prepará consentimiento y grabación.
- Probá el equipo y el entorno.
- No expliques la interfaz antes de tiempo.

### Durante

```text
Gracias por participar. No estás siendo evaluado; estamos probando el diseño.
Pedí en voz alta lo que pensás mientras lo hacés.
Si te trabás, no te voy a ayudar; está bien.
Podés abandonar en cualquier momento.
```

Tarea ejemplo:

```text
Sos una persona que busca un regalo de menos de $10.000.
Encontrá un producto de lavanda y agregalo al carrito.
```

### Después

- Preguntas abiertas: “¿Qué fue lo más confuso?”, “¿Qué esperabas que pasara?”.
- No preguntes “¿Te gustó?” como única medida.
- Registrá éxito, tiempo, errores y citas.
- Priorizá hallazgos por frecuencia e impacto.

## 2. Encuestas

Buenas preguntas:

- “¿Cuándo fue la última vez que compraste algo online?” (comportamiento pasado)
- “¿Qué te impidió completar la compra?” (barrera)
- “¿Qué tan fácil fue encontrar lo que buscabas?” (escala)

Malas preguntas:

- “¿Te gustaría una función de…?” (intención hipotética)
- “¿No creés que el nuevo diseño es mejor?” (sugerente)
- “¿Cuánto pagarías?” (sin contexto)

Escalas:

- **SEQ (Single Ease Question):** 1-7, “¿Qué tan fácil fue completar esta tarea?”.
- **SUS:** 10 ítems, 0-100; útil para comparar, no para diagnosticar.
- **CSAT:** satisfacción puntual.
- **NPS:** intención de recomendar; no es una medida de diseño por sí sola.

## 3. A/B test

### Checklist

- [ ] Hipótesis escrita.
- [ ] Una métrica primaria.
- [ ] Guardrails definidos.
- [ ] Unidad de aleatorización.
- [ ] Cálculo de poder.
- [ ] Duración mínima.
- [ ] Instrumentación probada.
- [ ] Sin cambios durante el test.
- [ ] Segmentos predefinidos.
- [ ] Criterio de decisión.

### Cálculo de muestra

No inventes un número. Usá una calculadora de poder con:

- tasa base,
- efecto mínimo detectable,
- poder (80 %),
- significancia (5 %),
- variantes.

Si el tráfico no alcanza para detectar un efecto realista, no hagas A/B: usá research cualitativo o un rollout por cohortes.

### Lectura

- Reportá efecto, intervalo de confianza y tamaño de muestra.
- No declares ganador por un pico de un día.
- Revisá guardrails.
- Documentá el resultado aunque sea negativo.
- Si el efecto es pequeño, preguntate si justifica el costo.

## 4. Embudo de checkout

| Paso | Evento | Qué mide |
|---|---|---|
| Ver producto | `product_viewed` | Interés |
| Añadir al carrito | `add_to_cart` | Intención |
| Iniciar checkout | `checkout_started` | Paso a compra |
| Contacto | `checkout_contact_completed` | Fricción de datos |
| Envío | `checkout_shipping_completed` | Costo/opciones |
| Pago | `checkout_payment_started` | Confianza |
| Compra | `purchase` | Conversión |
| Error | `checkout_error` | Campo y tipo |

Propiedades: dispositivo, país, método de pago, usuario nuevo/recurrente. Nunca PII.

## 5. Core Web Vitals

| Métrica | Bueno | Necesita mejora | Malo |
|---|---|---|---|
| LCP | ≤ 2.5 s | 2.5-4.0 s | > 4.0 s |
| INP | ≤ 200 ms | 200-500 ms | > 500 ms |
| CLS | ≤ 0.1 | 0.1-0.25 | > 0.25 |

Se miden en el percentil 75 de usuarios reales. Lab data (Lighthouse) ayuda a diagnosticar, pero no reemplaza field data.

## 6. Reporte de research

```md
## Pregunta
¿Por qué los usuarios abandonan el paso de envío?

## Método
5 tests moderados + 2 semanas de analítica.

## Hallazgos
1. 4/5 no encontraban el costo de envío antes del pago.
2. 3/5 abandonaron al ver un costo mayor al esperado.
3. El selector de provincia no se entendía.

## Evidencia
Citas, clips, embudo y capturas.

## Limitaciones
Muestra pequeña; solo mobile; mercado AR.

## Recomendación
Mostrar costo estimado en la ficha y en el carrito; probar A/B.

## Próximo paso
Test de usabilidad de la nueva versión.
```

## 7. Priorización

| Criterio | Pregunta |
|---|---|
| Impacto | ¿Cuántos usuarios y cuánto afecta? |
| Frecuencia | ¿Pasa seguido? |
| Severidad | ¿Bloquea o solo molesta? |
| Confianza | ¿Qué evidencia tenemos? |
| Esfuerzo | ¿Cuánto cuesta? |
| Riesgo | ¿Qué puede romper? |

Una matriz impacto × esfuerzo ayuda a ordenar, pero la evidencia manda.

## 8. Errores de medición

- Medir solo clics y no tareas completadas.
- Usar NPS como única métrica de diseño.
- Comparar periodos con estacionalidad distinta.
- Cambiar el test a mitad de camino.
- Ignorar la accesibilidad en la muestra.
- No documentar la instrumentación.
- Confundir usuarios nuevos con recurrentes.
- Atribuir conversión a un rediseño sin control.
