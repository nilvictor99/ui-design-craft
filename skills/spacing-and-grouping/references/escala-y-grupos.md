# Escala y ejemplos de grupos

## Escala base 8

```css
:root {
  --space-0-5: 4px;
  --space-1: 8px;
  --space-1-5: 12px;
  --space-2: 16px;
  --space-3: 24px;
  --space-4: 32px;
  --space-6: 48px;
}
```

## Tarjeta: aplicación

```css
.card__body {
  padding: var(--space-2);          /* 16 px */
  display: flex;
  flex-direction: column;
}

.card__group {
  display: flex;
  flex-direction: column;
  gap: var(--space-0-5);            /* 4 px interno */
}

.card__group + .card__group {
  margin-top: var(--space-2);       /* 16 px entre grupos */
}

.card__cta {
  margin-top: var(--space-3);       /* 24 px al CTA */
}
```

Resultado:

```text
padding 16
  nombre
  gap 4
  categoría
  gap 16
  precio
  gap 4
  cuotas
  gap 24
  botón
padding 16
```

## Antes / después

**Antes**

```css
.card { padding: 21px 13px; }
.card h3 { margin-bottom: 14px; }
.card .price { margin-top: 9px; }
.card .installments { margin-top: 11px; }
.card button { margin-top: 18px; }
```

Problemas: valores fuera de escala, gaps internos mayores que los externos, botón sin aislamiento.

**Después**

```css
.card { padding: 16px; }
.card__name { margin: 0; }
.card__category { margin-top: 4px; }
.card__price { margin-top: 16px; }
.card__installments { margin-top: 4px; }
.card__cta { margin-top: 24px; }
```

## Secciones de página

```css
.section {
  padding-block: var(--space-6);    /* 48 px */
}
.section__header {
  margin-bottom: var(--space-4);    /* 32 px */
}
.section__grid {
  gap: var(--space-3);              /* 24 px */
}
```

## Señales de que la escala se rompió

- Hay más de 6 valores distintos de gap en un mismo componente.
- Los valores terminan en 1, 3, 7 o 9 sin justificación.
- El espacio entre el título y su contenido es igual o menor que el espacio entre secciones.
- El botón está a la misma distancia del precio que las cuotas.
- En móvil, los grupos se juntan y se confunden.

## Regla de compactación

No agregues aire "para que respire" dentro de un grupo. El aire va **entre** grupos. Una tarjeta compacta y bien agrupada se lee mejor que una tarjeta espaciosa y desordenada.
