---
name: forms-and-validation
description: >-
  Design accessible forms with clear labels, correct input types, helpful
  validation, and recoverable errors. Use when building login, signup, address,
  payment, search, or newsletter forms; when errors are unclear; or when autofill
  and mobile keyboards fail. Spanish triggers: formulario, validación, error,
  label, placeholder, autocomplete, input, checkout, accesibilidad.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Forms and Validation

Un formulario es una conversación, no un interrogatorio. Cada campo debe explicar qué necesita, por qué y qué hacer cuando algo falla.

## Cuándo usarlo

- Hay que diseñar o corregir un formulario.
- Los errores no se entienden o no se asocian al campo.
- El placeholder reemplaza al label.
- El autofill o el teclado móvil no funcionan.
- Hay que reducir abandono en registro, dirección o pago.
- Se implementan validación, estados y accesibilidad.

## Estructura mínima

1. **Label visible** arriba del campo, asociado con `for`/`id`.
2. **Ayuda** opcional debajo, antes del error.
3. **Control** con `type`, `name`, `autocomplete` e `inputmode` correctos.
4. **Error** debajo del campo, asociado con `aria-describedby` y `aria-invalid`.
5. **Acción** clara, con un solo botón primario.

## Reglas

- **Placeholder no es label.** El placeholder desaparece al escribir y suele tener bajo contraste.
- **Un campo, una pregunta.** No pidas “Nombre completo” si necesitás nombre y apellido por separado, ni al revés sin razón.
- **Obligatorio con texto.** “Obligatorio” o “opcional” visible; el asterisco solo no alcanza.
- **No valides mientras se escribe.** Validá al salir del campo (`blur`) o al enviar. Si validás en vivo, no marques error hasta que el usuario termine.
- **No borres lo escrito.** Al fallar, conservá los valores y enfocá el primer error.
- **Errores específicos.** “Ingresá un correo con formato nombre@dominio.com”, no “Campo inválido”.
- **Un resumen de errores** al inicio del formulario, con enlaces a cada campo.
- **Permití pegar.** No bloquees el pegado en contraseñas, códigos o tarjetas.
- **No uses CAPTCHA como primera barrera.** Si es necesario, ofrecé alternativa accesible.
- **No pidas datos dos veces.** Reutilizá dirección de envío para facturación si aplica (3.3.7).
- **Autenticación accesible.** Permití gestores de contraseñas, autofill y códigos de un solo uso; no impongas pruebas cognitivas (3.3.8).

## Tipos y autocomplete

| Campo | `type` | `autocomplete` | `inputmode` |
|---|---|---|---|
| Correo | `email` | `email` | `email` |
| Teléfono | `tel` | `tel` | `tel` |
| Nombre | `text` | `given-name` | `text` |
| Apellido | `text` | `family-name` | `text` |
| Dirección | `text` | `street-address` | `text` |
| Ciudad | `text` | `address-level2` | `text` |
| Provincia | `text` | `address-level1` | `text` |
| Código postal | `text` | `postal-code` | `numeric` |
| País | `select` | `country-name` | — |
| Tarjeta | `text` | `cc-number` | `numeric` |
| Vencimiento | `text` | `cc-exp` | `numeric` |
| CVV | `text` | `cc-csc` | `numeric` |
| Usuario | `text` | `username` | `text` |
| Contraseña | `password` | `current-password` / `new-password` | — |
| Código OTP | `text` | `one-time-code` | `numeric` |

## Validación

```html
<form novalidate>
  <div class="field">
    <label for="email">Correo electrónico</label>
    <input id="email" name="email" type="email" autocomplete="email"
           aria-describedby="email-help email-error" aria-invalid="true">
    <p id="email-help">Lo usamos para enviarte el comprobante.</p>
    <p id="email-error" class="error">Ingresá un correo con formato nombre@dominio.com.</p>
  </div>
  <button type="submit">Crear cuenta</button>
</form>
```

```js
const form = document.querySelector("form");
const email = document.querySelector("#email");

form.addEventListener("submit", (event) => {
  if (!email.validity.valid) {
    event.preventDefault();
    email.setAttribute("aria-invalid", "true");
    email.focus();
  }
});
```

La validación nativa es un buen punto de partida, pero sus mensajes varían por navegador e idioma. Si usás `novalidate`, implementá mensajes propios y accesibles.

## Errores

| Mal | Bien |
|---|---|
| “Error” | “El correo no tiene @. Ejemplo: nombre@dominio.com” |
| “Campo inválido” | “El código postal debe tener 4 dígitos.” |
| “Contraseña incorrecta” | “La contraseña no coincide. Probá de nuevo o recuperala.” |
| “Datos incorrectos” | “El número de tarjeta no es válido. Revisá los 16 dígitos.” |
| Borde rojo sin texto | Borde + texto + `aria-invalid` + foco |

## Estados

- **Default:** borde visible, fondo distinto de la página.
- **Focus:** anillo visible, no solo cambio de borde.
- **Error:** borde + texto + ícono; no solo color.
- **Disabled:** evitar; si es necesario, explicar por qué.
- **Loading:** deshabilitar botón, mostrar progreso, evitar doble envío.
- **Success:** confirmación clara con próximo paso.

## Accesibilidad

- Labels visibles y asociados; `fieldset`/`legend` para grupos.
- Errores anunciados con `aria-describedby` y `aria-invalid`.
- Resumen de errores con foco al primero.
- Foco visible; orden lógico; autofill y tiempo extensible.
- Sin CAPTCHA como primera barrera; autenticación accesible (3.3.8).

## Contrato de salida

- **Estructura:** campos, labels, ayudas y agrupación.
- **Validación:** cuándo, cómo y con qué mensaje.
- **Accesibilidad:** foco, errores y autofill.
- **Estados:** default, focus, error, loading, success.
- **Pruebas:** teclado, lector, móvil y envío vacío.

## Referencias

- [Formulario accesible de ejemplo](references/formulario-accesible.md)
- [Native &lt;details&gt; / &lt;summary&gt;](references/native-details-summary.md)
- [Fuentes y estándares](references/fuentes.md)
