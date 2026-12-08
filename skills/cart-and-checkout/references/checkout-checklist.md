# Checklist de checkout

## A. Carrito

- [ ] Cada ítem muestra imagen, nombre, variante, cantidad y precio.
- [ ] Se puede editar la cantidad y quitar el ítem.
- [ ] Quitar tiene confirmación o “Deshacer”.
- [ ] Subtotal, envío estimado e impuestos son claros.
- [ ] El código de descuento no domina la pantalla.
- [ ] “Seguir comprando” e “Ir al checkout” tienen jerarquía distinta.
- [ ] El carrito vacío ofrece una salida útil.
- [ ] El carrito persiste si se recarga la página.

## B. Entrada al checkout

- [ ] Se puede comprar como invitado.
- [ ] Crear cuenta es opcional y posterior.
- [ ] Se muestran métodos express si existen.
- [ ] Se explica qué pasa después.
- [ ] No hay newsletter obligatoria.
- [ ] No hay timers falsos ni presión engañosa.

## C. Contacto y envío

- [ ] Email con `autocomplete="email"`.
- [ ] Teléfono solo si es necesario.
- [ ] Dirección con `autocomplete` correcto.
- [ ] País y código postal antes de ciudad/provincia si aplica.
- [ ] Se puede usar la dirección de envío para facturación.
- [ ] Métodos de envío con costo y plazo visibles.
- [ ] El costo total se actualiza al cambiar el método.

## D. Pago

- [ ] Métodos de pago reconocibles.
- [ ] Moneda y total visibles antes de pagar.
- [ ] Los campos de tarjeta permiten pegar y autofill.
- [ ] CVV tiene ayuda contextual.
- [ ] Los errores son específicos y no revelan datos sensibles.
- [ ] Se puede reintentar o elegir otro método.
- [ ] Hay confirmación antes del cobro.
- [ ] Si hay redirección, se avisa y se conserva el carrito.

## E. Revisión y confirmación

- [ ] Resumen con ítems, cantidades, envío, impuestos, descuento y total.
- [ ] El total coincide con el cargo.
- [ ] Se puede editar sin perder el progreso.
- [ ] La confirmación tiene número de pedido.
- [ ] La confirmación explica el próximo paso y el plazo.
- [ ] La confirmación se puede guardar o enviar por email.
- [ ] El foco va al encabezado de confirmación.

## F. Accesibilidad

- [ ] Flujo completo con teclado.
- [ ] Foco visible en cada control.
- [ ] Errores con resumen y foco al primero.
- [ ] `aria-invalid` y `aria-describedby` en campos inválidos.
- [ ] Cambios de total anunciados con `role="status"`.
- [ ] Pasos con nombre y estado.
- [ ] Sin gestos o arrastres obligatorios.
- [ ] Timeout extensible.
- [ ] Contraste AA en texto y controles.

## G. Mobile

- [ ] Un campo por fila.
- [ ] Teclados correctos (`email`, `tel`, `numeric`).
- [ ] CTA alcanzable con una mano.
- [ ] Resumen del pedido colapsable pero visible.
- [ ] Sin scroll horizontal.
- [ ] Sin modales que tapen el campo activo.
- [ ] La confirmación se lee sin zoom.

## H. Medición

- [ ] Evento por paso: inicio, contacto, envío, pago, compra.
- [ ] Error por campo y tipo.
- [ ] Abandono por paso.
- [ ] Tiempo por paso.
- [ ] Uso de guest checkout.
- [ ] Método de pago.
- [ ] Encuesta de abandono fuera del flujo de pago.

## Señales de alerta

- “Creá una cuenta para continuar”.
- Envío calculado después de ingresar la tarjeta.
- Error “Algo salió mal” sin detalle.
- Formulario que se limpia al fallar.
- Total que cambia en el último paso.
- CTA “Pagar” sin monto.
- Confirmación sin número de pedido.
- Checkout que no funciona a 320 px.
- Campo de tarjeta que bloquea el pegado.
- CAPTCHA antes de cualquier intento.
