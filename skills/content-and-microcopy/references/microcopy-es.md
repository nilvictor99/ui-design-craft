# Microcopy en español

## 1. Patrones por componente

### Botón primario
- Verbo + objeto: “Guardar cambios”, “Crear cuenta”, “Añadir al carrito”.
- Sin “Enviar” si se puede ser específico.
- Sin signos de exclamación.

### Botón secundario
- “Cancelar”, “Volver”, “Seguir comprando”.
- No compite visualmente con el primario.
- “Cancelar” no debe ser ambiguo si hay pérdida de datos: “Descartar cambios”.

### Label
- “Correo electrónico”, no “Ingresá tu correo electrónico”.
- “Teléfono (opcional)”.
- “Código postal”, no “CP”.

### Ayuda
- Formato: “Mínimo 8 caracteres”.
- Ejemplo: “Ejemplo: nombre@dominio.com”.
- Privacidad: “Solo lo usamos para enviarte el comprobante”.

### Error
- Qué pasó, por qué y cómo corregir.
- Sin culpar.
- Sin códigos internos.

### Confirmación
- “Pedido confirmado”.
- Número de pedido.
- Próximo paso y plazo.
- No solo “¡Genial!”.

### Estado vacío
- Qué es esta sección.
- Por qué está vacía.
- Qué hacer ahora.

### Toast
- “Producto añadido al carrito”.
- “Cambios guardados”.
- “No pudimos guardar. Reintentar”.

## 2. Glosario de consistencia

Elegí un término y usalo siempre:

| Concepto | Término | Evitar |
|---|---|---|
| Comprar | `carrito` | `cesta`, `bolsa` (salvo localización) |
| Finalizar | `checkout` o `finalizar compra` | `pagar` si aún no se cobra |
| Registrarse | `crear cuenta` | `registrarse`, `sign up` |
| Iniciar sesión | `iniciar sesión` | `loguearse`, `entrar` |
| Producto | `producto` | `artículo`, `ítem` mezclados |
| Envío | `envío` | `despacho`, `shipping` |
| Devolución | `devolución` | `retorno` |
| Correo | `correo electrónico` | `email`, `mail` mezclados |

Si la marca usa “cesta”, usá “cesta” en toda la UI. La consistencia importa más que la preferencia.

## 3. Antes/después

| Antes | Después | Por qué |
|---|---|---|
| `Haga clic aquí para ver más` | `Ver todos los productos` | El enlace se entiende solo |
| `Introduzca su correo` | `Correo electrónico` | Label, no instrucción |
| `Error 422` | `El correo ya está registrado. Iniciá sesión o usá otro.` | Explica y ofrece salida |
| `Operación exitosa` | `Cambios guardados` | Claro y breve |
| `No hay datos` | `Todavía no tenés pedidos. Cuando compres, vas a verlos acá.` | Contexto y acción |
| `¿Está seguro?` | `¿Eliminar este producto del carrito?` | Concreto |
| `Aceptar` | `Eliminar producto` | Describe el resultado |
| `Nombre Completo` | `Nombre completo` | Sentence case |
| `LUNES 5 DE ENERO` | `Lunes 5 de enero` | Sentence case |
| `10%` | `10 %` | Convención española |

## 4. Puntuación y estilo

- Sin punto final en labels, botones, badges y títulos cortos.
- Punto final en frases completas de ayuda, errores y descripciones.
- Comillas angulares o latinas según la guía de estilo; sé consistente.
- Guion para rangos: `3-5 días`; raya para aclaraciones: `—`.
- Dos puntos para introducir listas o ejemplos.
- Signos de interrogación y exclamación de apertura y cierre: `¿Qué...?`, `¡...!`.
- No uses mayúsculas para enfatizar; usá negrita con moderación.

## 5. Lenguaje inclusivo

- Evitá “usuario” genérico si podés hablar de “vos” o “tu cuenta”.
- Evitá “los usuarios” cuando hablás de la persona que tenés enfrente.
- No uses “discapacitado”; usá “persona con discapacidad” si es necesario.
- No uses “normal” como opuesto de accesible.
- Evitá chistes sobre edad, género, origen o capacidad.
- Si usás voseo, mantenelo en toda la UI.

## 6. Fechas, moneda y unidades

| Dato | Formato | Ejemplo |
|---|---|---|
| Fecha | Día + mes + año | `5 de diciembre de 2026` |
| Fecha corta | dd/mm/aaaa | `05/12/2026` |
| Moneda | Símbolo + espacio + importe + código | `$ 12.500 ARS` |
| Decimal | Coma | `12,50 €` |
| Porcentaje | Número + espacio + % | `10 %` |
| Peso | Número + espacio + unidad | `100 g` |
| Rango | Guion | `3-5 días hábiles` |

Aclarar si el precio incluye impuestos. No uses `$` sin país si el público es internacional.

## 7. Textos transaccionales

### Confirmación de pedido

```text
Pedido confirmado
Gracias, [nombre]. Tu pedido #12345 está en preparación.
Llega entre el 8 y el 10 de diciembre.
Te enviamos el comprobante a [email].
[Ver pedido] [Seguir comprando]
```

### Error de pago

```text
No pudimos procesar el pago.
Tu tarjeta fue rechazada por el banco. Probá con otra tarjeta o contactá a tu banco.
No se realizó ningún cargo.
[Intentar de nuevo] [Elegir otro método]
```

### Recuperar contraseña

```text
Revisá tu correo
Si existe una cuenta con [email], te enviamos un enlace para restablecer la contraseña.
El enlace vence en 30 minutos.
```

No confirmes si un correo existe o no (seguridad).

## 8. Checklist de revisión

- [ ] Sentence case.
- [ ] Voz activa.
- [ ] Segunda persona consistente.
- [ ] Sin jerga innecesaria.
- [ ] Sin “clic aquí”.
- [ ] Botones con verbo + objeto.
- [ ] Errores con cómo corregir.
- [ ] Estados vacíos con acción.
- [ ] Números y fechas consistentes.
- [ ] Términos consistentes con el glosario.
- [ ] Se entiende sin contexto visual.
- [ ] Se lee bien con lector de pantalla.
