# Formulario accesible de ejemplo

Formulario de alta de cuenta con nombre, correo, contraseña y aceptación. Incluye label visible, ayuda, error asociado, resumen de errores y foco.

```html
<form class="form" novalidate>
  <div class="form__summary" role="alert" hidden>
    <h2>Revisá estos campos</h2>
    <ul></ul>
  </div>

  <div class="field">
    <label for="nombre">Nombre</label>
    <input id="nombre" name="nombre" type="text" autocomplete="given-name"
           aria-describedby="nombre-error" required>
    <p id="nombre-error" class="field__error" hidden>
      Ingresá tu nombre.
    </p>
  </div>

  <div class="field">
    <label for="email">Correo electrónico</label>
    <input id="email" name="email" type="email" autocomplete="email"
           inputmode="email" aria-describedby="email-help email-error" required>
    <p id="email-help" class="field__help">Lo usamos para enviarte el comprobante.</p>
    <p id="email-error" class="field__error" hidden>
      Ingresá un correo con formato nombre@dominio.com.
    </p>
  </div>

  <div class="field">
    <label for="password">Contraseña</label>
    <input id="password" name="password" type="password"
           autocomplete="new-password" aria-describedby="password-help password-error"
           minlength="8" required>
    <p id="password-help" class="field__help">Mínimo 8 caracteres.</p>
    <p id="password-error" class="field__error" hidden>
      La contraseña debe tener al menos 8 caracteres.
    </p>
  </div>

  <div class="field field--check">
    <input id="terms" name="terms" type="checkbox" aria-describedby="terms-error" required>
    <label for="terms">Acepto los términos y la política de privacidad.</label>
    <p id="terms-error" class="field__error" hidden>
      Tenés que aceptar los términos para continuar.
    </p>
  </div>

  <button type="submit" class="button">Crear cuenta</button>
</form>
```

## CSS

```css
.form {
  display: grid;
  gap: 1.25rem;
  max-width: 28rem;
}

.field {
  display: grid;
  gap: 0.375rem;
}

.field label {
  font-weight: 600;
  font-size: 0.9375rem;
}

.field input {
  min-height: 2.75rem;
  padding: 0.625rem 0.75rem;
  border: 1px solid #94a3b8;
  border-radius: 0.5rem;
  font: inherit;
  background: #ffffff;
  color: #0f172a;
}

.field input:focus-visible {
  outline: 3px solid #1a56db;
  outline-offset: 2px;
  border-color: #1a56db;
}

.field input[aria-invalid="true"] {
  border-color: #b91c1c;
}

.field__help {
  margin: 0;
  font-size: 0.875rem;
  color: #475569;
}

.field__error {
  margin: 0;
  font-size: 0.875rem;
  color: #b91c1c;
  font-weight: 500;
}

.field--check {
  grid-template-columns: auto 1fr;
  align-items: start;
  gap: 0.5rem;
}

.field--check input {
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.125rem;
}

.field--check .field__error {
  grid-column: 2;
}

.form__summary {
  padding: 1rem;
  border: 1px solid #b91c1c;
  border-radius: 0.5rem;
  background: #fef2f2;
  color: #7f1d1d;
}

.button {
  min-height: 2.75rem;
  padding: 0.75rem 1rem;
  border: 0;
  border-radius: 0.5rem;
  background: #1a56db;
  color: #ffffff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.button:focus-visible {
  outline: 3px solid #1a56db;
  outline-offset: 3px;
}
```

## JavaScript

```js
const form = document.querySelector(".form");
const summary = form.querySelector(".form__summary");
const summaryList = summary.querySelector("ul");
const fields = [...form.querySelectorAll("input")];

function errorFor(input) {
  return form.querySelector(`#${input.id}-error`);
}

function validate(input) {
  const error = errorFor(input);
  let message = "";

  if (input.type === "checkbox" && !input.checked) {
    message = "Tenés que aceptar los términos para continuar.";
  } else if (!input.value.trim()) {
    message = "Este campo es obligatorio.";
  } else if (input.type === "email" && !input.validity.valid) {
    message = "Ingresá un correo con formato nombre@dominio.com.";
  } else if (input.type === "password" && input.value.length < 8) {
    message = "La contraseña debe tener al menos 8 caracteres.";
  }

  input.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) {
    error.hidden = !message;
    error.textContent = message;
  }

  return message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const errors = fields.map((input) => ({ input, message: validate(input) }))
    .filter((item) => item.message);

  if (errors.length) {
    summaryList.innerHTML = "";
    for (const { input, message } of errors) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${input.id}`;
      link.textContent = message;
      item.append(link);
      summaryList.append(item);
    }
    summary.hidden = false;
    summary.focus();
    return;
  }

  summary.hidden = true;
  form.reset();
});

for (const input of fields) {
  input.addEventListener("blur", () => validate(input));
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") validate(input);
  });
}
```

## Por qué funciona

- Label visible y asociado; el placeholder no se usa como label.
- `autocomplete` correcto para nombre, correo y contraseña nueva.
- `inputmode="email"` para el teclado móvil.
- Error asociado con `aria-describedby` y `aria-invalid`.
- Resumen de errores con `role="alert"` y foco al enviar.
- Los enlaces del resumen llevan al campo.
- Validación al salir y al enviar; no molesta en cada tecla.
- El checkbox tiene label y error propio.
- El botón mide 44 px de alto.

## Variantes

- **Contraseña visible:** agregar un botón “Mostrar” con `aria-pressed`.
- **Código OTP:** `autocomplete="one-time-code"` y `inputmode="numeric"`.
- **Dirección:** `street-address`, `address-level2`, `postal-code`, `country-name`.
- **Pago:** `cc-number`, `cc-exp`, `cc-csc`; no bloquear pegar.
- **Búsqueda:** `type="search"`, label visible y `role="search"` en el contenedor.

## Pruebas

- [ ] Enviar vacío: resumen visible, foco en el resumen, campos marcados.
- [ ] Corregir un campo: el error desaparece sin borrar el valor.
- [ ] Navegar solo con teclado.
- [ ] Leer con NVDA/VoiceOver.
- [ ] Autofill completa los campos.
- [ ] Zoom 400 % y 320 px.
- [ ] Modo oscuro: bordes, errores y foco visibles.
