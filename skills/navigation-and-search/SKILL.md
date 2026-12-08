---
name: navigation-and-search
description: >-
  Design navigation, menus, breadcrumbs, search, filters, and sorting so users
  always know where they are and how to move. Use when navigation is confusing,
  search returns poor results, filters are hard to clear, or mobile menus and
  breadcrumbs need accessible behavior. Spanish triggers: navegación, menú,
  breadcrumbs, búsqueda, filtros, ordenar, paginación, wayfinding, hamburguesa.
metadata:
  author: ui-design-craft
  version: "2.0.0"
  language: es
---

# Navigation and Search

La navegación responde tres preguntas: **dónde estoy, qué puedo hacer y cómo vuelvo**. Si el usuario tiene que adivinarlas, el diseño falla.

## Cuándo usarlo

- El menú principal es confuso o está oculto sin necesidad.
- El usuario no sabe en qué sección está.
- La búsqueda no muestra resultados útiles o no tiene estado vacío.
- Los filtros se aplican solos, no se pueden limpiar o no muestran lo aplicado.
- Hay que diseñar breadcrumbs, tabs, paginación o un menú móvil.
- Se audita wayfinding en un catálogo o dashboard.

## Principios

1. **Orientación.** Marcá la sección actual y el camino recorrido.
2. **Consistencia.** La navegación principal se repite en las mismas posiciones.
3. **Prioridad.** Pocas opciones de primer nivel; el resto se agrupa.
4. **Visibilidad.** No ocultes funciones principales detrás de un ícono sin label.
5. **Búsqueda como red de seguridad.** Siempre accesible, con label y resultados claros.
6. **Filtros reversibles.** Mostrá lo aplicado y permití limpiar todo.
7. **Teclado y foco.** Menús, combobox y filtros deben funcionar sin mouse.

## Navegación principal

- 5-7 opciones de primer nivel como máximo; si hay más, agrupá.
- La opción actual tiene estado visible (`aria-current="page"` y estilo).
- El logo lleva al inicio.
- El skip link va primero.
- En desktop, no escondas la nav principal si hay espacio.
- En móvil, el botón de menú tiene label, `aria-expanded` y `aria-controls`.
- El menú abierto atrapa el foco y se cierra con Escape; el foco vuelve al botón.

```html
<nav aria-label="Principal">
  <ul>
    <li><a href="/" aria-current="page">Inicio</a></li>
    <li><a href="/productos">Productos</a></li>
    <li><a href="/ayuda">Ayuda</a></li>
  </ul>
</nav>
```

## Breadcrumbs

- Reflejan la jerarquía, no el historial.
- El último elemento es la página actual, no un enlace.
- No reemplazan la navegación principal.
- En móvil, se pueden truncar los niveles intermedios, no el inicio ni el actual.

```html
<nav aria-label="Migas de pan">
  <ol>
    <li><a href="/">Inicio</a></li>
    <li><a href="/productos">Productos</a></li>
    <li aria-current="page">Jabón de lavanda</li>
  </ol>
</nav>
```

## Búsqueda

- Label visible o `aria-label` claro; no solo un ícono de lupa.
- Placeholder con ejemplo, no instrucciones críticas.
- Resultados con conteo y término buscado.
- Estado vacío con sugerencias: revisar ortografía, quitar filtros, buscar categoría.
- Sugerencias con patrón combobox accesible si son interactivas.
- No cambies el contexto al escribir; esperá a que el usuario elija.
- Cargá resultados con `role="status"` para anunciar cambios.

```html
<form role="search" action="/buscar">
  <label for="q">Buscar productos</label>
  <input id="q" name="q" type="search" autocomplete="off">
  <button type="submit">Buscar</button>
</form>
```

## Filtros y orden

- Mostrá los filtros aplicados como chips con “Quitar”.
- Un botón “Limpiar todo” visible.
- Mostrá el conteo de resultados y actualizalo.
- No apliques filtros al cambiar un checkbox sin avisar; usá “Aplicar” o actualizá con anuncio.
- En móvil, el panel de filtros puede ser un drawer; el botón muestra cuántos filtros hay.
- El orden actual es visible y persistente.
- La paginación o “Cargar más” no debe perder la posición ni los filtros.
- Si no hay resultados, no ocultes los filtros: permití ajustarlos.

## Tabs

- Solo para secciones relacionadas en el mismo contexto.
- No para navegación principal.
- `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, flechas.
- La pestaña activa se ve sin depender solo del color.

## Paginación

- “Anterior” y “Siguiente” con labels; página actual con `aria-current="page"`.
- No solo íconos sin nombre; filtros y orden persisten en la URL.

## Auditoría

1. ¿Se entiende la sección actual sin leer la URL?
2. ¿La nav principal es la misma en todas las páginas?
3. ¿El menú móvil funciona con teclado y lector?
4. ¿La búsqueda tiene label, resultados y estado vacío?
5. ¿Los filtros muestran lo aplicado y se pueden limpiar?
6. ¿El foco se mantiene al filtrar o paginar?
7. ¿La URL refleja búsqueda, filtros y orden?
8. ¿Hay breadcrumbs cuando la jerarquía lo justifica?

## Errores comunes

| Error | Consecuencia | Fix |
|---|---|---|
| Menú hamburguesa en desktop | Funciones ocultas | Nav visible si hay espacio |
| Solo ícono de lupa | No se entiende | Label o `aria-label` |
| Filtros que se aplican solos | Cambios inesperados | “Aplicar” o anuncio claro |
| Chips sin “quitar” | Usuario desorientado | Chip removible + limpiar todo |
| `aria-current` ausente | Sin orientación | Marcá la página actual |
| Breadcrumb clickeable al final | Confusión | Último ítem como texto |

## Contrato de salida

- **Mapa:** niveles, sección actual y caminos.
- **Componentes:** nav, breadcrumbs, búsqueda, filtros, paginación.
- **Estados:** vacío, cargando, error, sin resultados.
- **Accesibilidad:** teclado, foco, `aria-current`, labels.
- **Medición:** búsquedas sin resultados, uso de filtros, rebote.
## Referencias
- [Patrones de navegación](references/patrones-navegacion.md)
- [Anchor Positioning API](references/anchor-positioning.md)
- [Popover API & &lt;dialog&gt;](references/popover-dialog-api.md)
- [Fuentes y estándares](references/fuentes.md)
