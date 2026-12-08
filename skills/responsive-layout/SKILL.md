---
name: responsive-layout
description: >-
  Design and fix responsive layouts that work from 320 CSS pixels to large
  screens, including zoom and orientation changes. Use when a page breaks on
  mobile, has horizontal scroll, fixed widths, tables or grids that do not
  adapt, or components need container queries instead of viewport queries.
  Spanish triggers: responsive, móvil, tablet, breakpoints, grid, flex, reflow,
  scroll horizontal, zoom, contenedor, adaptativo.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Responsive Layout

Responsive no significa “tres breakpoints de dispositivo”. Significa que el contenido sigue siendo legible y operable cuando el espacio cambia, el usuario hace zoom o el texto se expande.

## Cuándo usarlo

- La página se rompe en móvil o aparece scroll horizontal.
- Hay anchos fijos, `height` rígidas o posiciones absolutas frágiles.
- Las tarjetas no se adaptan al contenedor.
- Hay que definir breakpoints o una escala de layout.
- Una tabla, un menú o un formulario no se puede usar en pantalla chica.
- Se audita reflow a 320 CSS px o zoom 400 %.

## Principios

1. **Mobile first.** El layout base es el más angosto; las mejoras se agregan con `min-width`.
2. **Breakpoints por contenido.** Se parte cuando el contenido se rompe, no cuando lo dice un catálogo de dispositivos.
3. **Fluido antes que saltos.** `clamp()`, `minmax()`, `auto-fit` y porcentajes resuelven la mayoría de los casos.
4. **Componentes que se adaptan a su contenedor.** Container queries para tarjetas, sidebars y bloques reutilizables.
5. **Sin alturas rígidas.** `min-height` en lugar de `height`; el contenido decide.
6. **Una sola dirección de scroll.** Nada de scroll horizontal en contenido normal.
7. **Táctil y teclado.** El layout no puede depender de hover.

## Breakpoints de partida

No son una ley. Son un punto de partida para un equipo:

| Rango | Uso típico |
|---|---|
| 320-479 px | Móvil chico; límite de reflow |
| 480-767 px | Móvil grande |
| 768-1023 px | Tablet vertical |
| 1024-1279 px | Laptop |
| 1280 px+ | Desktop y contenedores amplios |

Definilos como tokens (`--breakpoint-sm`, `--breakpoint-md`, etc.) o en un mapa de configuración. Si el diseño se rompe a 900 px, agregá ese breakpoint, no uno “oficial”.

## Patrones

### Grid de tarjetas

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
}
```

### Tipografía fluida

```css
h1 {
  font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem);
  line-height: 1.1;
}
```

### Imagen estable

```css
.media {
  aspect-ratio: 4 / 3;
  width: 100%;
  overflow: hidden;
}

.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

### Container query

```css
.card-host {
  container-type: inline-size;
}

@container (min-width: 28rem) {
  .card {
    grid-template-columns: 8rem 1fr;
  }
}
```

## Reglas específicas

- **Sin `width` fijos en px** para contenedores principales. Usá `max-width`, `%`, `fr` o `min()`.
- **Sin `height` fija** en bloques con texto. Usá `min-height`.
- **`min-width: 0`** en hijos de flex/grid que contienen texto para permitir el wrap.
- **`overflow-wrap: anywhere`** en emails, URLs y códigos largos.
- **Tablas:** scroll horizontal contenido con `overflow-x: auto` y `tabindex="0"` si es necesario; o convertí a lista de pares en móvil.
- **Nav:** no ocultes la navegación principal detrás de un menú si hay espacio; el patrón móvil no siempre sirve en desktop.
- **100vh:** usá `100dvh` o `100svh` para evitar saltos por la barra del navegador.
- **Safe areas:** `env(safe-area-inset-*)` en pantallas con notch.
- **Hover:** todo lo que aparece con hover debe funcionar con foco y toque.
- **Imágenes:** `srcset` y `sizes`; no sirvas una imagen de 2000 px en un thumb de 80 px.

## Auditoría

1. Probá 320, 375, 768, 1024, 1440 y 1920 px.
2. Hacé zoom 200 % y 400 %.
3. Rotá a horizontal en móvil.
4. Activá texto grande del sistema.
5. Buscá `overflow-x` y anchos fijos.
6. Revisá tablas, modales, menús y checkout.
7. Medí CLS: las imágenes y embeds deben reservar espacio.

## Errores comunes

| Error | Consecuencia | Fix |
|---|---|---|
| `width: 1200px` en el hero | Scroll horizontal | `width: 100%; max-width: 75rem` |
| `height: 600px` en una card | Texto cortado | `min-height` o `aspect-ratio` |
| Breakpoints solo en 768/1024 | Contenido roto entre medio | Breakpoint por contenido |
| `flex: 1` sin `min-width: 0` | El texto desborda | `min-width: 0` |
| Ocultar todo en móvil | Funciones inaccesibles | Reorganizar, no ocultar |
| Fuente en px sin escala | No responde al zoom | `rem` + `clamp()` |
| Tabla con 8 columnas | Ilegible | Scroll contenido o patrón de tarjetas |

## Contrato de salida

- **Rangos probados:** ancho, zoom, orientación.
- **Cambios:** layout, breakpoints y tokens usados.
- **Riesgos:** contenido largo, idiomas, tablas y estados vacíos.
- **Verificación:** sin scroll horizontal, sin superposición, foco usable.

## Referencias
- [Patrones y snippets](references/patrones.md)
- [Container Queries: Size + Style](references/container-style-queries.md)
- [Fuentes y estándares](references/fuentes.md)
