# Reglas duras

Estas reglas no son preferencias. Si una se rompe, hay que justificarlo por escrito y verificar que no introduce un problema mayor.

## Composición

1. **Eje izquierdo.** El texto que puede envolver se alinea a la izquierda. El centrado se reserva para fragmentos de una línea.
2. **Grupos por proximidad.** Lo que se lee junto está más cerca entre sí que de lo que no pertenece al grupo.
3. **Una decisión principal.** Cada pantalla tiene una acción o un dato protagonista. Si todo compite, nada destaca.
4. **Dos ventajas.** El protagonista se separa con al menos dos de estas tres: tamaño, peso, contraste.
5. **Aire intencional.** El espacio se construye con una escala documentada; no con valores mágicos.

## Color y tipografía

6. **Base desaturada.** El 60 % del área es base, el 30 % superficie y el 10 % acento. La superficie se separa por luminosidad.
7. **Un acento.** El color saturado señala interacción o énfasis; no decora fondos grandes.
8. **Dos familias como máximo.** La segunda solo para display o logo.
9. **Sentence case.** Labels, botones, badges y subtítulos en español no usan Title Case ni mayúsculas sostenidas.
10. **Números estables.** Precios y datos numéricos usan `font-variant-numeric: tabular-nums`.

## Accesibilidad

11. **Contraste AA.** Texto normal ≥ 4.5:1; texto grande ≥ 3:1; componentes y gráficos ≥ 3:1.
12. **Teclado.** Todo control es alcanzable y operable con teclado, en un orden lógico.
13. **Foco visible.** El indicador de foco se ve y no queda oculto por contenido pegajoso.
14. **Nombre accesible.** Todo control tiene nombre, rol y valor; los íconos solos llevan `aria-label` o texto visible.
15. **Labels persistentes.** El placeholder no reemplaza al label. El error se asocia al campo.
16. **Objetivo táctil.** Mínimo 24×24 CSS px; recomendado 44×44.
17. **Sin color como único canal.** Estado, error o énfasis se acompañan de texto o forma.
18. **Reflow.** La interfaz funciona a 320 CSS px de ancho y con zoom 400 %, sin scroll horizontal.
19. **Movimiento seguro.** `prefers-reduced-motion` desactiva o reduce animaciones no esenciales.

## Performance y contenido

20. **Sin saltos.** Imágenes y embeds reservan espacio con `width`/`height` o `aspect-ratio`.
21. **Carga diferida.** Lo que está bajo el pliegue usa `loading="lazy"`; la imagen LCP no se difiere.
22. **Contenido real.** Los estados vacíos, de error y de carga se diseñan con texto real, no con “Lorem ipsum”.
23. **Error explicado.** El mensaje dice qué pasó y cómo corregirlo, sin culpar al usuario.
24. **Una acción por botón.** El label describe el resultado: “Añadir al carrito”, no “Enviar”.

## Verificación

- Prueba de ojos entrecerrados: el protagonista aparece primero.
- Prueba de grises: la jerarquía sobrevive sin color.
- Prueba de proximidad: se entiende qué va con qué sin leer.
- Prueba de 320 px y zoom 400 %.
- Prueba de teclado: Tab, Shift+Tab, Enter, Espacio, Escape.
- Prueba de lector de pantalla en el flujo principal.
- Prueba de red lenta: no hay saltos ni bloqueos.
