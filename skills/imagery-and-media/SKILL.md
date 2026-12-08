---
name: imagery-and-media
description: >-
  Choose, optimize, and describe images, video, and icons in product UI. Use when
  images cause layout shift, are oversized, lack alt text, need responsive
  sources or art direction, or when a media-heavy page must meet Core Web
  Vitals. Spanish triggers: imágenes, fotos, video, alt, texto alternativo,
  srcset, lazy loading, CLS, LCP, íconos, medios.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Imagery and Media

Una imagen no es decoración: es contenido con costo de red, peso visual y obligación de accesibilidad. La decisión correcta es la que muestra el producto sin castigar la carga.

## Cuándo usarlo

- Hay que elegir o recortar imágenes de producto.
- La página salta al cargar (CLS) por imágenes sin dimensiones.
- Las imágenes pesan de más o se ven borrosas.
- Faltan `alt` o los `alt` son inútiles (“imagen”, “foto”).
- Hay que implementar `srcset`, `sizes` o `<picture>`.
- Se audita LCP o performance visual.
- Hay video, íconos o placeholders.

## Principios

1. **La imagen sirve a una decisión.** Producto, textura, contexto o prueba. Si no ayuda, sobra.
2. **Proporción estable.** `width`/`height` o `aspect-ratio` siempre.
3. **Resolución correcta.** Ni 4000 px para un thumb ni 300 px para un hero.
4. **Formato moderno con fallback.** AVIF/WebP y un fallback razonable.
5. **Alt con intención.** Describe la función o el contenido; no repitas el nombre del archivo.
6. **La imagen LCP no se difiere.** `loading="lazy"` va debajo del pliegue, no en el hero.
7. **El texto no va en imágenes.** Si es contenido, es HTML.

## Formatos

| Formato | Uso | Nota |
|---|---|---|
| AVIF | Fotos y gradientes | Mejor compresión; verificar soporte y calidad |
| WebP | Fotos y transparencias | Amplio soporte |
| JPEG | Fallback fotográfico | Calidad 70-85 |
| PNG | Transparencia o capturas | Puede pesar mucho |
| SVG | Íconos, logos, ilustraciones | Escalable; cuidar accesibilidad |
| Video MP4/WebM | Demos cortas | Poster + subtítulos + controles |

## Imagen responsive

```html
<img
  src="producto-640.jpg"
  srcset="producto-320.jpg 320w, producto-640.jpg 640w, producto-1280.jpg 1280w"
  sizes="(min-width: 64rem) 25vw, (min-width: 48rem) 33vw, 50vw"
  width="640"
  height="480"
  alt="Jabón artesanal de lavanda sobre una repisa de madera"
  decoding="async">
```

Para arte dirigido (recorte distinto en móvil):

```html
<picture>
  <source media="(min-width: 48rem)" srcset="hero-wide.avif" type="image/avif">
  <source media="(min-width: 48rem)" srcset="hero-wide.webp" type="image/webp">
  <img src="hero-square.jpg" width="800" height="800" alt="..." loading="eager" fetchpriority="high">
</picture>
```

## Alt text

| Caso | Alt |
|---|---|
| Producto | “Jabón de lavanda en barra, 100 g” |
| Imagen funcional (link/botón) | “Ver ficha del jabón de lavanda” |
| Decorativa | `alt=""` |
| Gráfico informativo | Resumen del dato + tabla o descripción |
| Logo con enlace | Nombre de la marca |
| Captura con texto | Transcribir el texto relevante |
| Avatar | Nombre de la persona, si aporta |

No empieces con “Imagen de…”. No repitas el caption. No uses el nombre del archivo.

## Performance

- **LCP:** identificá la imagen más grande del primer viewport. Usá `fetchpriority="high"`, `loading="eager"` y `decoding="sync"` si corresponde.
- **Debajo del pliegue:** `loading="lazy"` y `decoding="async"`.
- **Dimensiones:** siempre `width`/`height` o `aspect-ratio` para reservar espacio.
- **Compresión:** ajustá calidad; para fotos, 70-85 suele bastar.
- **CDN:** serví tamaños cercanos al uso real.
- **Preload:** solo para la imagen LCP o fuentes críticas; no para todo.
- **Video:** poster, `preload="metadata"`, sin autoplay con sonido, subtítulos.
- **Íconos:** SVG inline o sprite; `currentColor`; `aria-hidden="true"` si son decorativos.

## Placeholders

- Usá un color o patrón de la marca, no un spinner infinito.
- Mantené la proporción final para no producir CLS.
- No muestres un placeholder que parezca una foto real y luego cambie sin transición.
- En listados, skeletons con la misma estructura que la card final.

## Auditoría

1. Listá todas las imágenes y su función.
2. Verificá dimensiones, formato y peso.
3. Revisá `alt` en contexto.
4. Medí LCP y CLS antes/después.
5. Probá red lenta y caché vacía.
6. Revisá imágenes en modo oscuro.
7. Verificá video: subtítulos, controles, poster y pausa.

## Errores comunes

| Error | Consecuencia | Fix |
|---|---|---|
| Sin `width`/`height` | CLS | `aspect-ratio` o atributos |
| `loading="lazy"` en el hero | LCP peor | `eager` + `fetchpriority` |
| `alt="imagen"` | Inútil para lectores | Describir contenido/función |
| `alt` en decorativas | Ruido | `alt=""` |
| Imagen de 3000 px en card | Peso y datos | `srcset`/`sizes` |
| Texto dentro de la imagen | No se traduce ni se lee | Texto HTML |
| Autoplay con audio | Molesto e inaccesible | Controles y silencio |

## Contrato de salida

- **Inventario:** imágenes, función, formato y peso.
- **Cambios:** `srcset`, dimensiones, alt y carga.
- **Accesibilidad:** decisión de alt por imagen.
- **Performance:** LCP/CLS antes/después si se puede medir.
- **Riesgos:** CDN, formatos y contenido dinámico.

## Referencias

- [Imágenes, alt y performance](references/imagenes-y-alt.md)
- [Fuentes y estándares](references/fuentes.md)
