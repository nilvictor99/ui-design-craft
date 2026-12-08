---
name: content-and-microcopy
description: >-
  Write clear Spanish UI copy, labels, buttons, errors, empty states, and help
  text. Use when text sounds robotic, buttons are vague, errors blame the user,
  labels use Title Case, or a flow needs consistent tone and terminology.
  Spanish triggers: microcopy, textos, copy, tono, labels, botones, errores,
  estados vacíos, sentence case, contenido, UX writing.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Content and Microcopy

El texto es interfaz. Un botón mal nombrado, un error vago o un label en Title Case generan más fricción que muchos píxeles mal alineados.

## Cuándo usarlo

- Hay que escribir o revisar labels, botones, errores, ayudas o estados vacíos.
- El tono es inconsistente entre pantallas.
- Los botones dicen “Enviar”, “Aceptar” o “Continuar” sin contexto.
- Los errores culpan al usuario o no explican cómo corregir.
- Hay Title Case, mayúsculas sostenidas o jerga.
- Se localiza o traduce una interfaz al español.

## Principios

1. **Claridad antes que ingenio.** Si el chiste agrega duda, sobra.
2. **Voz activa y segunda persona.** “Guardamos tus cambios”, no “Los cambios han sido guardados”.
3. **Concreto.** Decí qué pasa, cuándo y qué puede hacer el usuario.
4. **Breve.** Una idea por frase; una acción por botón.
5. **Consistente.** Un mismo concepto tiene un mismo nombre en toda la UI.
6. **Respetuoso.** No culpes, no grites, no uses mayúsculas sostenidas.
7. **Traducible.** Evitá concatenaciones y juegos de palabras difíciles de localizar.

## Sentence case en español

- Mayúscula inicial solo en la primera palabra y en nombres propios.
- Días, meses, idiomas y cargos van en minúscula: `lunes`, `enero`, `español`, `directora`.
- Siglas se mantienen: `IVA`, `SKU`, `USD`.
- Marcas mantienen su grafía: `Doña Tere`, `iPhone`.

| Mal | Bien |
|---|---|
| `AÑADIR AL CARRITO` | `Añadir al carrito` |
| `OFERTA DEL MES` | `Oferta del mes` |
| `Jabón Artesanal De Lavanda` | `Jabón artesanal de lavanda` |
| `NUEVO PRODUCTO` | `Nuevo producto` |
| `IVA INCLUIDO` | `IVA incluido` |

## Botones

El label describe el resultado, no el mecanismo.

| Mal | Bien |
|---|---|
| `Enviar` | `Crear cuenta` |
| `Aceptar` | `Guardar cambios` |
| `Continuar` | `Continuar con el pago` |
| `Sí` | `Eliminar producto` |
| `Comprar` (si agrega al carrito) | `Añadir al carrito` |
| `Haga clic aquí` | `Ver política de devoluciones` |

## Errores

Estructura: **qué pasó + por qué + cómo corregir**.

| Mal | Bien |
|---|---|
| `Error` | `No pudimos guardar los cambios. Revisá tu conexión y volvé a intentar.` |
| `Campo inválido` | `Ingresá un correo con formato nombre@dominio.com.` |
| `Contraseña incorrecta` | `La contraseña no coincide. Probá de nuevo o recuperala.` |
| `Datos incorrectos` | `El código postal debe tener 4 dígitos.` |
| `No autorizado` | `Tu sesión venció. Iniciá sesión para continuar.` |

No uses “ups”, “oops”, “lo sentimos” como sustituto de la explicación. No culpes (“Ingresaste mal el dato”). No reveles información sensible.

## Estados vacíos

- Explicá por qué está vacío.
- Decí qué puede hacer el usuario.
- Ofrecé una acción primaria.
- No uses humor si el usuario está bloqueado.

```text
Todavía no tenés pedidos.
Cuando compres algo, vas a ver el estado acá.
[Explorar productos]
```

## Números, fechas y moneda

- Moneda explícita: `$ 12.500 ARS` o `12,50 €`, según el país.
- No mezcles separadores: `1,000.50` y `1.000,50` en la misma UI.
- Fechas completas cuando hay riesgo: `5 de diciembre de 2026`, no `05/12/26`.
- Unidades con espacio: `100 g`, `2 kg`, `30 cm`.
- Porcentajes: `10 %` con espacio en español.
- Rangos: `3-5 días hábiles`.

## Enlaces

- El texto del enlace se entiende fuera de contexto.
- No uses “clic aquí”, “más info” o “leer más” sin objeto.
- Si el enlace descarga, avisalo: “Descargar factura (PDF)”.

## Localización

- Dejá 30-40 % de expansión; no concatenes frases (usá ICU).
- Manejá plurales y género con el sistema de traducción.
- Evitá modismos si el público es amplio; si usás voseo, sé consistente.
- No traduzcas marcas ni nombres de productos.

## Accesibilidad

- Labels visibles, no solo `aria-label`; errores anunciados y asociados.
- Enlaces descriptivos; `alt` con función o contenido.
- No uses solo íconos o color para comunicar.

## Auditoría

- [ ] Todos los botones describen una acción.
- [ ] Los errores explican cómo corregir.
- [ ] No hay Title Case ni mayúsculas sostenidas.
- [ ] Los labels son visibles y claros.
- [ ] Los estados vacíos ofrecen salida.
- [ ] Los números y fechas son consistentes.
- [ ] Los enlaces se entienden fuera de contexto.
- [ ] El tono es consistente.
- [ ] No hay jerga innecesaria.
- [ ] El texto se entiende con lector de pantalla.

## Contrato de salida

- **Inventario:** textos por pantalla y función.
- **Cambios:** antes/después con razón.
- **Glosario:** términos y nombres consistentes.
- **Accesibilidad:** labels, errores y enlaces.
- **Riesgos:** localización y texto dinámico.

## Referencias

- [Microcopy en español](references/microcopy-es.md)
- [Fuentes y estándares](references/fuentes.md)
