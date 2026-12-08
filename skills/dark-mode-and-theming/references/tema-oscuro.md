# Guía de tema oscuro

## Superficies

En claro, la elevación suele ir de gris a blanco. En oscuro, la elevación va de casi-negro a gris más claro. Una escala de partida:

| Nivel | Claro | Oscuro | Uso |
|---|---|---|---|
| 0 | `#ffffff` | `#0b1120` | Fondo de página |
| 1 | `#f8fafc` | `#111827` | Card, panel |
| 2 | `#f1f5f9` | `#1f2937` | Menú, popover |
| 3 | `#e2e8f0` | `#334155` | Modal, elemento elevado |

No son valores universales: verificalos con la marca y el contraste.

## Texto

| Rol | Claro | Oscuro | Contraste |
|---|---|---|---|
| Principal | `#0f172a` | `#e5e7eb` | Alto |
| Secundario | `#475569` | `#9ca3af` | Medio |
| Deshabilitado | `#94a3b8` | `#6b7280` | Bajo, pero legible |
| Enlace | `#1a56db` | `#93c5fd` | 4.5:1 |

El texto deshabilitado no está exento de accesibilidad si transmite información; no lo hagas ilegible.

## Marca

Un color de marca pensado para fondo blanco suele fallar en oscuro. Estrategia:

1. Mantené el tono.
2. Subí la luminosidad.
3. Bajá la saturación si el color “brilla”.
4. Verificá contraste sobre la superficie oscura.
5. Probá el color en botón, texto y borde.

```css
:root { --brand: #1a56db; --brand-contrast: #ffffff; }
[data-theme="dark"] { --brand: #60a5fa; --brand-contrast: #0b1120; }
```

## Imágenes

- **Fotos:** no invertir. Si tienen fondo blanco, usar una versión con fondo oscuro o un contenedor con borde.
- **Ilustraciones:** exportar variante para cada tema o usar `currentColor` en SVG.
- **Logos:** variante clara/oscura; no aplicar filtros globales.
- **Gráficos:** paleta categórica propia por tema; verificar daltonismo.
- **Capturas de producto:** pueden necesitar un marco o fondo neutro.

## Formularios

- Inputs: fondo ligeramente distinto de la superficie, borde visible, texto de contraste.
- Placeholder: no debe ser el único label; en oscuro suele quedar demasiado tenue.
- Autofill: el amarillo del navegador puede romper el tema; probalo.
- Selects y date pickers nativos: `color-scheme: dark` ayuda.
- Errores: rojo accesible, no rojo puro saturado.

## Foco

```css
:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
}
```

En oscuro, un anillo azul oscuro puede desaparecer. Usá una variante clara o un doble anillo (claro + oscuro) para fondos variables.

## Cambio de tema sin flash

```html
<script>
  (function () {
    var stored = localStorage.getItem("theme");
    var dark = stored === "dark" || (!stored && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  })();
</script>
```

Debe ir en `<head>`, antes del CSS crítico o inmediatamente después.

## Pruebas

- [ ] Captura de cada pantalla en claro y oscuro.
- [ ] Contraste medido en ambos.
- [ ] Navegación con teclado y foco visible.
- [ ] Imágenes, logos e íconos.
- [ ] Inputs, selects, checkboxes y radios.
- [ ] Scrollbars y controles nativos.
- [ ] Cambio de tema en caliente sin CLS.
- [ ] Persistencia al recargar.
- [ ] Sistema en oscuro sin elección manual.
- [ ] Preferencia manual gana sobre el sistema.
