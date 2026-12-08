# Imágenes, alt y performance

## 1. Decisión de alt

```text
¿La imagen aporta información o función?
├── No → alt=""
└── Sí
    ├── ¿Es un producto? → nombre + atributo visible relevante
    ├── ¿Es un enlace/botón? → acción (“Ver ficha de…”)
    ├── ¿Es un gráfico? → resumen del dato + acceso a la tabla
    ├── ¿Es un logo? → nombre de la marca
    ├── ¿Es un avatar? → nombre de la persona
    └── ¿Es una captura? → transcribir el texto relevante
```

## 2. Ejemplos

```html
<img src="jabon-lavanda.jpg" width="640" height="480"
     alt="Jabón artesanal de lavanda en barra, 100 g">
```

```html
<a href="/producto/jabon-lavanda">
  <img src="jabon-lavanda.jpg" width="320" height="240"
       alt="Ver ficha del jabón de lavanda">
</a>
```

```html
<img src="separador.svg" alt="">
```

```html
<figure>
  <img src="ventas-2026.png" width="960" height="540"
       alt="Ventas mensuales: pico en mayo y caída en agosto">
  <figcaption>Ventas mensuales 2026. <a href="#tabla-ventas">Ver tabla</a></figcaption>
</figure>
```

## 3. `srcset` y `sizes`

```html
<img
  src="card-480.jpg"
  srcset="card-240.jpg 240w,
          card-480.jpg 480w,
          card-960.jpg 960w"
  sizes="(min-width: 1024px) 240px, (min-width: 640px) 33vw, 50vw"
  width="480" height="360"
  alt="Taza de cerámica blanca sobre mesa de madera"
  loading="lazy" decoding="async">
```

`sizes` describe el ancho **renderizado**, no el ancho del archivo. Si el layout cambia, `sizes` debe cambiar.

## 4. `<picture>` para arte dirigido

```html
<picture>
  <source media="(min-width: 768px)" srcset="hero-wide.avif" type="image/avif">
  <source media="(min-width: 768px)" srcset="hero-wide.webp" type="image/webp">
  <source srcset="hero-square.avif" type="image/avif">
  <img src="hero-square.jpg" width="800" height="800"
       alt="Mesa de trabajo con herramientas de cerámica"
       fetchpriority="high" decoding="sync">
</picture>
```

## 5. LCP

Checklist para la imagen principal:

- [ ] Es la imagen más grande del primer viewport.
- [ ] Tiene `fetchpriority="high"`.
- [ ] No tiene `loading="lazy"`.
- [ ] Está en el HTML inicial, no inyectada por JS.
- [ ] Tiene dimensiones reservadas.
- [ ] El servidor/CDN sirve un tamaño adecuado.
- [ ] No compite con fuentes o scripts que la retrasen.

## 6. CLS

Causas típicas:

- Imagen sin `width`/`height`.
- Anuncio o embed sin espacio reservado.
- Fuente que cambia de métricas al cargar.
- Banner que aparece después del primer render.
- Contenido dinámico insertado arriba del viewport.

Fixes:

```css
.media { aspect-ratio: 4 / 3; }
.media img { width: 100%; height: 100%; object-fit: cover; }
.ad-slot { min-height: 250px; }
```

```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2");
  font-display: swap;
  size-adjust: 100%;
}
```

## 7. Video

```html
<video controls preload="metadata" poster="demo-poster.jpg" width="1280" height="720">
  <source src="demo.webm" type="video/webm">
  <source src="demo.mp4" type="video/mp4">
  <track kind="captions" src="demo-es.vtt" srclang="es" label="Español" default>
  Tu navegador no reproduce este video. <a href="transcripcion.md">Ver transcripción</a>.
</video>
```

- Sin autoplay con sonido.
- Si hay autoplay decorativo, `muted`, `loop`, `playsinline` y pausa disponible.
- Subtítulos y transcripción.
- Poster con dimensiones.
- No uses video para texto que debe leerse.

## 8. Íconos

```html
<button type="button" aria-label="Cerrar">
  <svg aria-hidden="true" focusable="false" width="24" height="24">
    <use href="#icon-close"></use>
  </svg>
</button>
```

- Ícono decorativo: `aria-hidden="true"`.
- Ícono con función sin texto: nombre accesible.
- Ícono + texto: el texto es el nombre; el ícono se oculta.
- Tamaño táctil mínimo 24×24; recomendado 44×44.

## 9. Placeholders

```css
.media-skeleton {
  aspect-ratio: 4 / 3;
  background: linear-gradient(90deg, #f1f5f9, #e2e8f0, #f1f5f9);
  background-size: 200% 100%;
  animation: shimmer 1.2s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .media-skeleton { animation: none; }
}
```

Mantené la proporción final. No uses un skeleton con una forma distinta a la imagen real.
