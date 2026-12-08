---
name: cart-and-checkout
description: >-
  Design cart and checkout flows that reduce friction and abandonment. Use when
  building or auditing cart pages, guest checkout, address and payment forms,
  order summaries, error recovery, or confirmation screens. Spanish triggers:
  carrito, checkout, pago, compra, abandono, invitado, resumen de pedido,
  dirección, confirmación.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Cart and Checkout

El checkout es el lugar donde el usuario ya decidió. Cada paso extra, cada campo innecesario y cada error confuso cuesta dinero. La meta no es “tener un checkout”: es que el usuario termine sin dudar.

## Cuándo usarlo

- Hay que diseñar o auditar carrito, checkout o confirmación.
- El abandono es alto y no se sabe por qué.
- Se exige crear cuenta para comprar.
- Los errores de pago no se entienden.
- El resumen del pedido no coincide con el total.
- Hay que optimizar el checkout móvil.
- Se implementan pasos, autofill o pagos.

## Reglas de oro

1. **Guest checkout.** No obligues a crear cuenta para comprar. Ofrecé crear cuenta después, opcional.
2. **Pocos pasos.** Mostrá progreso y permití volver sin perder datos.
3. **Un objetivo por paso.** No mezcles newsletter, encuesta o registro con el pago.
4. **Costo total temprano.** Envío, impuestos y cargos antes del pago; sin sorpresas.
5. **Un CTA primario por paso.** “Continuar con el envío”, “Continuar con el pago”, “Confirmar compra”.
6. **Errores recuperables.** Explicá qué pasó, dónde y cómo corregirlo; conservá los datos.
7. **Confianza.** Pago seguro, políticas, soporte y métodos reconocibles.
8. **Mobile first.** El checkout se usa mucho en móvil; probalo con una mano y teclado.

## Carrito

- Imagen, nombre, variante, cantidad y precio por ítem.
- Editar cantidad y quitar con confirmación o deshacer.
- Subtotal, envío estimado e impuestos claros.
- Código de descuento visible pero no dominante.
- “Seguir comprando” y “Ir al checkout” con jerarquía clara.
- Estado vacío con recomendaciones, no solo “Tu carrito está vacío”.
- Persistencia entre sesiones y dispositivos si es posible.
- No ocultes el costo de envío hasta el final.

## Checkout

### Estructura recomendada

1. **Contacto** (email; teléfono solo si es necesario).
2. **Envío** (dirección, método, costo y plazo).
3. **Pago** (método, datos, facturación).
4. **Revisión** (ítems, dirección, total, condiciones).
5. **Confirmación** (número de pedido, resumen, próximo paso).

Podés combinar pasos en una página, pero mantené el orden lógico y el resumen visible.

### Formulario

- Labels visibles y `autocomplete` correcto.
- Dirección de envío reutilizable para facturación.
- No pidas teléfono si no lo necesitás.
- Código postal y país antes que ciudad/provincia si el formato depende del país.
- Validación al salir y al enviar.
- Errores junto al campo + resumen al inicio.
- No borres datos al fallar.
- Permití pegar en tarjeta y contraseña.
- No uses CAPTCHA como primera barrera.

### Pago

- Métodos reconocibles y con costo claro.
- No guardes datos sin consentimiento.
- Explicá el cobro y la moneda.
- Errores de tarjeta específicos y seguros (no reveles datos sensibles).
- Ofrecé reintento y método alternativo.
- Confirmación antes de cobrar (3.3.4).
- Si hay redirección, avisá y conservá el carrito.

### Resumen del pedido

- Visible en desktop; colapsable en móvil.
- Ítems, cantidades, envío, impuestos, descuento y total.
- El total debe coincidir exactamente con el cargo.
- Mostrá el ahorro si hay descuento.
- Editá desde el resumen sin perder el paso.

## Confianza y fricción

- No obligues a registrarse.
- No ocultes costos.
- No uses cuentagotas ni timers falsos.
- Mostrá soporte y política de devolución.
- Explicá qué pasa después de comprar.
- Usá lenguaje claro, no jerga de pasarela.

## Accesibilidad

- [ ] Todo el flujo se completa con teclado.
- [ ] El foco va al resumen de errores.
- [ ] Los errores se asocian a los campos.
- [ ] El resumen del pedido se actualiza y se anuncia.
- [ ] Los pasos tienen nombre y estado.
- [ ] El pago no depende de arrastrar ni de gestos.
- [ ] El tiempo de sesión se puede extender.
- [ ] Los campos de pago permiten autofill y pegado.
- [ ] La confirmación es un encabezado claro y recibe foco.

## Medición

- Abandono por paso (no solo total).
- Errores por campo.
- Tiempo por paso.
- Uso de guest checkout.
- Métodos de pago elegidos.
- Motivo de abandono (encuesta posterior, no durante el pago).
- A/B test con muestra suficiente; no atribuir a un rediseño sin evidencia.

## Errores comunes

| Error | Consecuencia | Fix |
|---|---|---|
| Registro obligatorio | Abandono | Guest checkout |
| Costos al final | Sorpresa y abandono | Costo total temprano |
| Muchos campos | Fricción | Solo lo necesario |
| Error genérico | No se puede corregir | Mensaje específico |
| Resumen oculto en móvil | Falta de control | Resumen colapsable visible |
| CTA “Pagar” sin total | Desconfianza | Mostrar total y moneda |
| Timer de urgencia falso | Pérdida de confianza | Eliminar |
| Confirmación ambigua | Ansiedad | Número de pedido y próximo paso |

## Contrato de salida

- **Flujo:** pasos, campos y decisiones.
- **Costos:** dónde y cuándo se muestran.
- **Errores:** captura, mensaje y recuperación.
- **Accesibilidad:** teclado, foco y anuncios.
- **Medición:** embudo y eventos propuestos.

## Referencias

- [Checklist de checkout](references/checkout-checklist.md)
- [Fuentes y estándares](references/fuentes.md)
