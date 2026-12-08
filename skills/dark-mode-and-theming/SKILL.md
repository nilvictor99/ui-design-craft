---
name: dark-mode-and-theming
description: >-
  Design and implement light, dark, and high-contrast themes without breaking
  hierarchy or accessibility. Use when adding a dark mode, a theme toggle, brand
  theming, system preference support, or when surfaces, borders, images, and
  focus rings look wrong in dark mode. Spanish triggers: modo oscuro, dark mode,
  tema, theming, prefers-color-scheme, contraste, superficies, toggle.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Dark Mode and Theming

El modo oscuro no es invertir colores. Es reconstruir la jerarquía con superficies, bordes y contraste, manteniendo la marca y la legibilidad.

## Cuándo usarlo

- Hay que agregar modo oscuro o un selector de tema.
- El tema oscuro se ve “lavado”, “plano” o con textos ilegibles.
- Las imágenes, sombras o bordes no funcionan en oscuro.
- La marca cambia de color y pierde contraste.
- Hay que respetar `prefers-color-scheme` y persistir la elección.
- Se necesita alto contraste o temas por marca.

## Principios

1. **Semántica primero.** Los componentes usan tokens (`color.surface.default`), no colores fijos.
2. **No inviertas.** Un gris claro no se convierte en su negativo; se elige una superficie oscura con la luminosidad correcta.
3. **Superficies por elevación.** En oscuro, las capas superiores suelen ser **más claras**, no más oscuras.
4. **Evitá negro y blanco puros.** `#000` y `#fff` aumentan el halo y el cansancio; usá casi-negro y casi-blanco.
5. **Contraste real.** Verificá 4.5:1 / 3:1 en ambos temas, no solo en claro.
6. **La marca se adapta.** Un azul de marca puede necesitar una variante más clara para fondo oscuro.
7. **Preferencia del sistema + control del usuario.** Respetá `prefers-color-scheme`, pero permití override y recordalo.

## Tokens de tema

```css
:root {
  color-scheme: light;
  --surface-default: #ffffff;
  --surface-raised: #f8fafc;
  --surface-overlay: #ffffff;
  --text-default: #0f172a;
  --text-muted: #64748b;
  --border-default: #e2e8f0;
  --border-strong: #94a3b8;
  --brand: #1a56db;
  --focus-ring: #1a56db;
  --shadow-raised: 0 1px 3px rgb(15 23 42 / 0.12);
}

[data-theme="dark"] {
  color-scheme: dark;
  --surface-default: #0b1120;
  --surface-raised: #111827;
  --surface-overlay: #1f2937;
  --text-default: #e5e7eb;
  --text-muted: #9ca3af;
  --border-default: #334155;
  --border-strong: #64748b;
  --brand: #60a5fa;
  --focus-ring: #93c5fd;
  --shadow-raised: 0 1px 3px rgb(0 0 0 / 0.5);
}
```

No dupliques todos los tokens: redefiní solo los semánticos que cambian.

## Toggle accesible

```html
<button type="button" id="theme-toggle" aria-pressed="false">
  <span class="theme-toggle__label">Tema oscuro</span>
</button>
```

```js
const root = document.documentElement;
const toggle = document.querySelector("#theme-toggle");
const stored = localStorage.getItem("theme");
const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
const initial = stored || (prefersDark ? "dark" : "light");

root.dataset.theme = initial;
toggle.setAttribute("aria-pressed", String(initial === "dark"));

toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
  toggle.setAttribute("aria-pressed", String(next === "dark"));
});
```

Para evitar el flash inicial, aplicá el tema antes de renderizar el contenido principal con un script inline pequeño en `<head>`.

## Reglas específicas

- **Texto:** casi-blanco sobre casi-negro; bajá contraste del body para reducir halos.
- **Superficies:** 3-4 niveles; elevación por luminosidad y borde, no solo sombra.
- **Bordes:** en oscuro separan mejor que sombras.
- **Imágenes:** no invertir; variante oscura o contenedor con borde; sin `filter: invert()` global.
- **Logos:** variante para fondo oscuro; sin filtros.
- **Gráficos:** paleta categórica por tema; verificá daltonismo.
- **Foco:** anillo que contraste con ambas superficies.
- **Estados:** hover, active, disabled, seleccionado con tokens propios.
- **`color-scheme`:** declara `light dark`; `meta name="theme-color"` actualizado.

## Auditoría de tema

- [ ] Todos los textos cumplen contraste en claro y oscuro.
- [ ] Los bordes y separadores se ven en ambos temas.
- [ ] El foco se ve en ambos temas.
- [ ] Las imágenes y logos tienen contraste.
- [ ] Los inputs, selects y scrollbars se adaptan.
- [ ] Los estados hover/active/disabled son distinguibles.
- [ ] No hay colores hardcodeados fuera de tokens.
- [ ] El tema persiste al recargar y no produce flash.
- [ ] `prefers-color-scheme` se respeta si no hay elección manual.
- [ ] El cambio de tema no rompe layout ni produce CLS.

## Errores comunes

| Error | Consecuencia | Fix |
|---|---|---|
| Invertir con `filter` | Fotos y logos irreales | Tokens + variantes de imagen |
| Fondo `#000` y texto `#fff` | Halo y fatiga | Casi-negro/casi-blanco |
| Misma sombra en oscuro | Elevación invisible | Superficie más clara + borde |
| Azul de marca sin ajustar | Contraste insuficiente | Variante más clara |
| Solo `prefers-color-scheme` | El usuario no puede elegir | Toggle + persistencia |
| Tema aplicado tarde | Flash blanco | Script inline temprano |
| Duplicar toda la paleta | Deriva entre temas | Semántica compartida |

## Contrato de salida

- **Estrategia:** sistema, manual o ambos; persistencia.
- **Tokens:** mapa de semántica para cada tema.
- **Componentes:** estados y casos especiales.
- **Verificación:** contraste, capturas y prueba de flash.
- **Riesgos:** imágenes, terceros, emails y PDFs.

## Referencias

- [Guía de tema oscuro](references/tema-oscuro.md)
- [Fuentes y estándares](references/fuentes.md)
