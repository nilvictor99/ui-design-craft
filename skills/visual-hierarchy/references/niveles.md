# Niveles y ejemplos CSS

## Tokens de jerarquía

```css
:root {
  --text-primary: #111827;
  --text-secondary: #6b7280;
  --text-tertiary: #9ca3af;

  --price-size: 26px;
  --price-weight: 700;
  --name-size: 16px;
  --name-weight: 500;
  --meta-size: 12px;
  --meta-weight: 400;
}
```

## Mal: todo compite

```css
.name {
  font-size: 18px;
  font-weight: 700;
  color: #111;
}
.price {
  font-size: 18px;
  font-weight: 500;
  color: #0f766e;
}
.badge {
  font-size: 14px;
  font-weight: 700;
  background: #dc2626;
  color: white;
}
.description {
  font-size: 15px;
  color: #111;
}
```

Problemas: nombre y precio del mismo tamaño; precio solo con color; badge más pesado que el precio; descripción con máximo contraste.

## Bien: tres niveles

```css
.name {
  font-size: 16px;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.35;
}
.price {
  font-size: 26px;
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}
.installments {
  font-size: 12px;
  font-weight: 400;
  color: var(--text-secondary);
}
.category {
  font-size: 12px;
  color: var(--text-secondary);
}
.badge {
  font-size: 11px;
  font-weight: 600;
  background: #f3f4f6;
  color: #374151;
}
```

El precio gana por tamaño + peso. Las cuotas y la categoría bajan por tamaño + color. El badge no grita.

## Precio: receta

| Propiedad | Valor | Por qué |
|---|---|---|
| `font-size` | 1.5-2× el nombre | Ventaja de tamaño |
| `font-weight` | 700 | Ventaja de peso |
| `color` | Texto principal | Ventaja de contraste |
| `font-variant-numeric` | `tabular-nums` | Evita saltos entre tarjetas |
| `line-height` | 1.1-1.2 | Bloque compacto |

No uses color de acento para el precio: el acento se reserva para la acción. El precio gana por tamaño y peso.

## Prueba de grises

Aplicá temporalmente:

```css
* {
  filter: grayscale(1);
}
```

Si el precio deja de ser el elemento dominante, la jerarquía dependía del color. Reforzá tamaño o peso.

## Prueba de desenfoque

```css
.catalog {
  filter: blur(4px);
}
```

A 2-3 metros, deberías ver un bloque dominante por tarjeta. Si ves una masa uniforme, no hay jerarquía.

## Cuántos niveles

- **3 niveles** es lo normal en una tarjeta: precio, nombre, metadatos.
- **4 niveles** es el máximo razonable: agrega el CTA como nivel propio.
- **5+ niveles** es señal de que hay contenido que debería salir del componente.
