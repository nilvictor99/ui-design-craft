# Checklist WCAG 2.2 AA

Referencia práctica por criterio. No reemplaza la especificación; sirve para auditar y priorizar. Nivel objetivo: **AA**. Los criterios AAA se marcan solo cuando el proyecto los exige.

## 1. Perceivable

### 1.1 Text alternatives

- **1.1.1 Non-text Content (A).** Imágenes con `alt` que describe función o contenido; decorativas con `alt=""`. Íconos solos con nombre accesible. Gráficos con resumen textual.

### 1.2 Time-based media

- **1.2.1 (A)** audio/video pregrabado con alternativa.
- **1.2.2 (A)** subtítulos para video pregrabado.
- **1.2.3 (A)** audiodescripción o alternativa para video.
- **1.2.4 (AA)** subtítulos para video en vivo.
- **1.2.5 (AA)** audiodescripción para video pregrabado.

### 1.3 Adaptable

- **1.3.1 Info and Relationships (A).** Estructura semántica: encabezados, listas, tablas con `th`, fieldsets y labels.
- **1.3.2 Meaningful Sequence (A).** El orden del DOM conserva el sentido de lectura.
- **1.3.3 Sensory Characteristics (A).** No depender solo de forma, color, tamaño o posición.
- **1.3.4 Orientation (AA).** Funciona en vertical y horizontal, salvo esencial.
- **1.3.5 Identify Input Purpose (AA).** `autocomplete` en campos de datos personales.

### 1.4 Distinguishable

- **1.4.1 Use of Color (A).** El color no es el único canal.
- **1.4.2 Audio Control (A).** Audio automático > 3 s se puede pausar o silenciar.
- **1.4.3 Contrast (Minimum) (AA).** 4.5:1 normal; 3:1 grande (≥ 24 px o ≥ 19 px bold).
- **1.4.4 Resize Text (AA).** Zoom 200 % sin pérdida.
- **1.4.5 Images of Text (AA).** Texto real, no imagen, salvo logo o esencial.
- **1.4.10 Reflow (AA).** 320 CSS px de ancho / 256 de alto sin scroll bidimensional.
- **1.4.11 Non-text Contrast (AA).** Componentes y gráficos ≥ 3:1.
- **1.4.12 Text Spacing (AA).** Soporta line-height 1.5×, párrafo 2×, letter 0.12× y word 0.16×.
- **1.4.13 Content on Hover or Focus (AA).** Tooltips descartables, hoverables y persistentes.

## 2. Operable

### 2.1 Keyboard accessible

- **2.1.1 Keyboard (A).** Toda función con teclado.
- **2.1.2 No Keyboard Trap (A).** Se puede salir de cualquier componente.
- **2.1.4 Character Key Shortcuts (A).** Atajos de una tecla se pueden desactivar o remapear.

### 2.2 Enough time

- **2.2.1 Timing Adjustable (A).** Tiempo límite ajustable o desactivable.
- **2.2.2 Pause, Stop, Hide (A).** Movimiento automático > 5 s se puede pausar.

### 2.3 Seizures

- **2.3.1 Three Flashes or Below Threshold (A).** Sin destellos peligrosos.

### 2.4 Navigable

- **2.4.1 Bypass Blocks (A).** Skip link o landmark.
- **2.4.2 Page Titled (A).** Título descriptivo.
- **2.4.3 Focus Order (A).** Orden lógico y predecible.
- **2.4.4 Link Purpose (In Context) (A).** El enlace se entiende por su texto o contexto.
- **2.4.5 Multiple Ways (AA).** Más de un camino para llegar a una página.
- **2.4.6 Headings and Labels (AA).** Descriptivos.
- **2.4.7 Focus Visible (AA).** Indicador visible.
- **2.4.11 Focus Not Obscured (Minimum) (AA).** El foco no queda completamente oculto por contenido del autor.
- **2.4.13 Focus Appearance (AAA).** No exigido en AA, pero recomendable.

### 2.5 Input modalities

- **2.5.1 Pointer Gestures (A).** Alternativa para gestos multipunto o de trazo.
- **2.5.2 Pointer Cancellation (A).** La acción se completa al soltar, no al presionar.
- **2.5.3 Label in Name (A).** El nombre accesible contiene el texto visible.
- **2.5.4 Motion Actuation (A).** Funciones por movimiento tienen alternativa.
- **2.5.7 Dragging Movements (AA).** Alternativa a arrastrar.
- **2.5.8 Target Size (Minimum) (AA).** 24×24 CSS px, con excepciones (espaciado, equivalente, en línea, esencial).

## 3. Understandable

- **3.1.1 Language of Page (A).** `lang`.
- **3.1.2 Language of Parts (AA).** `lang` en fragmentos en otro idioma.
- **3.2.1 On Focus (A).** El foco no cambia el contexto.
- **3.2.2 On Input (A).** Cambiar un valor no cambia el contexto sin aviso.
- **3.2.3 Consistent Navigation (AA).** Navegación consistente.
- **3.2.4 Consistent Identification (AA).** Componentes con la misma función se identifican igual.
- **3.2.6 Consistent Help (A).** Ayuda en la misma ubicación.
- **3.3.1 Error Identification (A).** Error identificado en texto.
- **3.3.2 Labels or Instructions (A).** Labels o instrucciones.
- **3.3.3 Error Suggestion (AA).** Sugerencia de corrección.
- **3.3.4 Error Prevention (Legal, Financial, Data) (AA).** Revisión, confirmación o reversión.
- **3.3.7 Redundant Entry (A).** No pedir dos veces la misma información.
- **3.3.8 Accessible Authentication (Minimum) (AA).** Sin pruebas cognitivas; permitir pegar, gestores de contraseñas y autofill.

## 4. Robust

- **4.1.2 Name, Role, Value (A).** Componentes con nombre, rol y estado expuestos.
- **4.1.3 Status Messages (AA).** Mensajes de estado anunciados sin robar foco.

## Pruebas mínimas por pantalla

| Prueba | Cómo | Falla si... |
|---|---|---|
| Teclado | Recorrer todo con Tab y activar con Enter/Espacio | Algo no se alcanza o no se activa |
| Foco | Mirar el indicador en cada control | No se ve o queda tapado |
| Zoom 400 % | Navegador al 400 % a 1280 px | Hay scroll horizontal o se pierde contenido |
| 320 px | Viewport de 320 CSS px | El layout se rompe |
| Contraste | Medir con WebAIM o axe | < 4.5:1 normal o < 3:1 grande/UI |
| Formulario | Enviar vacío y con errores | El error no se asocia o no se explica |
| Lector | NVDA/VoiceOver en el flujo principal | El orden o el nombre no tiene sentido |
| Movimiento | Activar reduced motion | La animación sigue | 

## Cómo reportar

```text
[Mayor] 1.4.3 Contrast (Minimum)
Ubicación: .price-note en ProductCard.css:88
Evidencia: #9aa0a6 sobre #ffffff = 2.8:1
Impacto: texto normal ilegible para baja visión
Fix: usar #5f6368 (4.6:1) o subir el tamaño a 24 px
Verificación: medir de nuevo y capturar el resultado
```
