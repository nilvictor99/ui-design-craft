# Pruebas manuales de accesibilidad

Las herramientas automáticas detectan una parte del problema. Estas pruebas cubren lo que ninguna herramienta ve.

## Preparación

- Navegador actualizado y otro distinto.
- Lector de pantalla: NVDA + Firefox en Windows, VoiceOver + Safari en macOS/iOS, TalkBack en Android.
- Zoom del navegador y viewport de 320 CSS px.
- Extensión axe DevTools o Lighthouse.
- Teclado sin mouse.

## 1. Teclado

1. Recargá la página y presioná Tab.
2. Verificá que el primer foco sea el skip link o el inicio lógico.
3. Recorré toda la pantalla: cada control debe recibir foco una vez.
4. Activá con Enter (enlaces, botones) y Espacio (botones, checkboxes).
5. Usá flechas en radios, selects, tabs y menús.
6. Cerrá modales y menús con Escape.
7. Confirmá que el foco vuelve al disparador.
8. Buscá trampas: si no podés salir de un componente, es bloqueante.

## 2. Foco

- El indicador se ve sobre cualquier fondo.
- No queda oculto por headers o barras pegajosas (2.4.11).
- El orden de foco coincide con el orden visual.
- El foco no salta al inicio de la página sin razón.
- Al abrir un modal, el foco entra al diálogo.

## 3. Zoom y reflow

- Navegador a 400 % con viewport de 1280 px: equivale a 320 CSS px.
- Sin scroll horizontal en contenido normal.
- El texto no se corta ni se superpone.
- Los botones siguen siendo usables.
- Probá también 200 % de zoom de texto.
- Activá text spacing forzado (extensión o CSS) y verificá que nada se rompa.

## 4. Contraste

- Medí texto normal (4.5:1), grande (3:1), bordes de inputs y foco (3:1).
- Revisá placeholders, texto deshabilitado y mensajes de error.
- Revisá estados hover, focus, active y visited.
- No confíes en el color: agregá texto o ícono.

## 5. Formularios

- Enviá vacío: aparece un resumen de errores y cada campo se marca.
- El foco va al resumen o al primer error.
- Cada error está asociado con `aria-describedby`.
- El error dice cómo corregir, no solo “campo inválido”.
- El autofill completa nombre, email, dirección y tarjeta.
- Se puede pegar en todos los campos, incluida la contraseña.
- El campo obligatorio se indica con texto, no solo con asterisco o color.
- Al corregir, el error desaparece sin borrar lo escrito.

## 6. Lector de pantalla

- El título de la página describe el contenido.
- Los landmarks se anuncian: navegación, main, footer.
- Los encabezados permiten navegar por estructura.
- Las imágenes tienen alt útil; las decorativas se omiten.
- Los íconos solos tienen nombre.
- Los mensajes dinámicos se anuncian (`role="status"`, `aria-live`).
- Las tablas tienen encabezados y caption cuando aplica.
- Los modales se anuncian como diálogo y tienen nombre.

## 7. Movimiento y tiempo

- `prefers-reduced-motion` detiene animaciones no esenciales.
- No hay parpadeos > 3 por segundo.
- Los carruseles se pueden pausar.
- Los timeouts avisan y permiten extender.
- Las animaciones no bloquean la lectura ni el foco.

## 8. Contenido y lenguaje

- `lang="es"` y `lang` en fragmentos en otro idioma.
- Los enlaces se entienden fuera de contexto o tienen `aria-label`.
- Los botones describen la acción.
- Las instrucciones no dependen de “arriba”, “izquierda” o “el botón verde”.
- Los mensajes de error no culpan al usuario.

## Evidencia

Guardá captura, selector, CSS computado y resultado de la medición. Un hallazgo sin evidencia es una opinión.

```text
Criterio: 3.3.1 Error Identification
Pantalla: /checkout
Selector: #card-number
Prueba: enviar el formulario vacío con teclado
Resultado: el borde se pone rojo, pero no hay texto ni foco
Severidad: bloqueante
Fix: resumen de errores + texto asociado + foco al primer campo inválido
```
