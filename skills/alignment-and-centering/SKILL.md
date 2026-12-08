---
name: alignment-and-centering
description: >-
  Fix alignment, centering, and reading-axis problems in UI. Use when text is
  centered across multiple lines, containers and text are confused, prices and
  CTAs do not share an axis, or short data fields look like a centered "text
  hive". Spanish triggers: alineación, centrado, texto centrado, eje, colmena
  de texto, contenedor centrado.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Alignment and Centering

El centrado no es un estilo: es una excepción para fragmentos de una línea. La regla por defecto es un borde izquierdo constante.

## Cuándo usarlo

- Hay párrafos, nombres o descripciones centrados.
- El contenedor está centrado y el texto también, sin necesidad.
- El precio y el botón no comparten eje.
- Varios datos cortos parecen una "colmena" centrada.
- La interfaz se siente inestable sin saber por qué.

## La distinción clave

| Concepto | Permitido | Problema |
|---|---|---|
| Centrar un **contenedor** con ancho máximo | Sí | No es lo mismo que centrar el texto |
| Centrar **texto de una línea** | Sí | Título corto, precio aislado, botón, badge |
| Centrar **texto multilínea** | No | El ojo pierde el inicio de cada renglón |

## Tabla de decisión

| Elemento | ¿Puede ocupar 2+ líneas? | Alineación |
|---|---|---|
| Nombre de producto | Sí | Izquierda |
| Categoría | Rara vez | Izquierda |
| Descripción | Sí | Izquierda |
| Precio | No | Izquierda (comparte eje con el CTA) |
| Cuotas | A veces | Izquierda |
| Botón | No | Centro del botón o izquierda |
| Badge | No | Centro del badge |
| Título de sección | No | Centro permitido |
| Párrafo | Sí | Izquierda |

## Detección

Buscá en el CSS o en las clases:

```bash
rg "text-align:\s*center|text-center|align-items:\s*center" src
```

No todo `align-items: center` es un error: alinear verticalmente un ícono está bien. El problema es el **texto** centrado en bloques que envuelven.

## Colmenas de texto

Cuando hay datos cortos juntos (marca, modelo, color), no los centres individualmente ni los separes con líneas. Alinealos en una columna izquierda con filas uniformes. El ojo lee la columna como unidad.

```text
Mal:                    Bien:
   Marca                  Marca     Acme
   Modelo                 Modelo    X2
   Color                  Color     Negro
```

## Eje precio / CTA

- Botón a la izquierda → precio con el mismo margen izquierdo.
- Botón a todo el ancho → precio a la izquierda y botón debajo, como bloque.
- Nunca precio centrado con botón a la izquierda, ni al revés.

## Flujo

1. **Marcá los ejes.** Dibujá la vertical del margen interno de la tarjeta o sección.
2. **Clasificá** cada texto: ¿una línea o puede envolver?
3. **Corregí** los multilínea a `text-align: left`.
4. **Unificá** el margen de texto, precio y CTA.
5. **Revisá** contenedores centrados: el contenedor puede seguir centrado; el texto no.
6. **Verificá** en móvil, donde todo envuelve más.

## Responsive y propiedades lógicas

- Usá `margin-inline`, `padding-inline`, `inset-inline` en lugar de `left/right` para soportar RTL.
- En flex/grid, `min-width: 0` evita que un texto largo desborde y rompa el eje.
- El centrado de un contenedor con `margin-inline: auto` es correcto; el texto interior sigue a la izquierda.
- En móvil, revisá que el wrap no convierta un título de una línea en un bloque centrado.
- No uses `text-align: justify`: crea ríos y rompe la lectura en pantallas angostas.

## Referencias

- [Patrones y fixes CSS](references/patrones.md)
- [Fuentes y estándares](references/fuentes.md)
