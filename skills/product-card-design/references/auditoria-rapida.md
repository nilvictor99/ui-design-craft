# Auditoría rápida de tarjeta

## 60 segundos

1. **Entrecerrá los ojos.** ¿Lo primero que ves es el precio? Si ves el badge, una descripción o el nombre, la jerarquía falla.
2. **Pasá a escala de grises.** ¿Sigue habiendo un elemento dominante? Si depende del color, el acento está haciendo de muleta.
3. **Seguí el borde izquierdo.** ¿Nombre, categoría, precio y cuotas arrancan en la misma vertical? Si no, hay ejes roto.
4. **Tapá el botón.** ¿Se entiende qué se vende y cuánto cuesta? Si no, falta información; si sobra, hay ruido.
5. **Contá badges.** ¿Más de dos? Sobra.
6. **Leé el nombre en voz alta.** ¿Está centrado y parte en dos líneas? Falla.

## Tabla de hallazgos

| Síntoma | Causa probable | Fix |
|---|---|---|
| "Se ve desordenada" | Gaps inconsistentes | Unidad base y grupos |
| "El precio no se ve" | Mismo peso/tamaño que el nombre | Subir tamaño y peso |
| "Hay demasiada info" | Letra chica en la tarjeta | Mover a la ficha |
| "Parece barata" | Fondos saturados y badges | Bajar saturación, limitar acento |
| "No sé dónde hacer clic" | CTA compite con el precio | Aislar el CTA con más espacio y único acento |
| "Las tarjetas saltan" | Altura variable del nombre | Reservar dos líneas |
| "No se lee" | Texto centrado multilínea | Alinear a la izquierda |

## Formato de reporte

```md
## Diagnóstico
Tarjeta sobrecargada: 4 badges, descripción de 3 líneas y precio del mismo tamaño que el nombre.

## Cambios
1. Eliminar descripción y especificaciones (regla 6).
2. Dejar un solo badge de estado (regla 10).
3. Precio a 24px/700; nombre a 16px/500 (regla 5).
4. Agrupar precio + cuotas con gap 4px; 16px al resto (regla 3-4).
5. Alinear todo a la izquierda (regla 1).

## Verificación
- [ ] Precio dominante en grises
- [ ] Nombre truncado a 2 líneas
- [ ] CTA con 24px de separación
```
