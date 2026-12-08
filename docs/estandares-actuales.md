# Estándares actuales

Resumen operativo de los estándares que usa la colección. No reemplaza las especificaciones; sirve para saber qué exigir y dónde verificarlo.

## 1. WCAG 2.2 nivel AA

**Qué es.** La recomendación del W3C para accesibilidad de contenido web. WCAG 2.2 se publicó en octubre de 2023 y es la versión estable de referencia.

**Nivel objetivo.** AA. Es el nivel que suelen exigir las normas públicas y la mayoría de los programas de cumplimiento.

**Umbrales clave.**

| Requisito | Criterio | Umbral |
|---|---|---|
| Contraste de texto normal | 1.4.3 | ≥ 4.5:1 |
| Contraste de texto grande | 1.4.3 | ≥ 3:1 |
| Contraste de componentes y gráficos | 1.4.11 | ≥ 3:1 |
| Reflow | 1.4.10 | 320 CSS px de ancho / 256 de alto |
| Zoom de texto | 1.4.4 | 200 % sin pérdida |
| Text spacing | 1.4.12 | line-height 1.5×, párrafo 2×, letra 0.12×, palabra 0.16× |
| Objetivo táctil | 2.5.8 | 24×24 CSS px, con excepciones |
| Foco no oculto | 2.4.11 | No completamente tapado por contenido del autor |

**Criterios nuevos de 2.2 relevantes para producto.**

- **2.4.11 Focus Not Obscured (Minimum) (AA).** El elemento con foco no queda completamente oculto por headers, banners o widgets.
- **2.5.7 Dragging Movements (AA).** Toda acción que usa arrastre tiene una alternativa de un solo puntero.
- **2.5.8 Target Size (Minimum) (AA).** 24×24 CSS px, con excepciones por espaciado, equivalente, en línea o esencial.
- **3.2.6 Consistent Help (A).** La ayuda aparece en la misma ubicación relativa.
- **3.3.7 Redundant Entry (A).** No pedir la misma información dos veces en el mismo proceso.
- **3.3.8 Accessible Authentication (Minimum) (AA).** Sin pruebas cognitivas; permitir autofill, pegado y gestores de contraseñas.

**Qué no es.** WCAG no es una certificación legal automática. La obligación depende de la jurisdicción (ADA, Section 508, European Accessibility Act, leyes locales). Una auditoría técnica es evidencia, no un certificado.

**Cómo verificar.** axe/Lighthouse para lo automático; teclado, lector de pantalla, zoom, reflow y contraste manual para el resto. Ver `skills/accessibility-wcag/references/pruebas.md`.

## 2. Core Web Vitals

**Qué son.** Métricas de experiencia de carga e interacción medidas con usuarios reales (field data), en el percentil 75.

| Métrica | Mide | Bueno | Necesita mejora | Malo |
|---|---|---|---|---|
| **LCP** | Carga del contenido principal | ≤ 2.5 s | 2.5-4.0 s | > 4.0 s |
| **INP** | Respuesta a interacciones | ≤ 200 ms | 200-500 ms | > 500 ms |
| **CLS** | Estabilidad visual | ≤ 0.1 | 0.1-0.25 | > 0.25 |

**INP reemplazó a FID** como métrica de interacción en marzo de 2024. FID ya no es una Core Web Vital.

**Métricas de diagnóstico.** FCP, TTFB, TBT, Speed Index. Sirven para laboratorio, no para decidir el cumplimiento.

**Cómo mejorar.**

- LCP: optimizar imagen/hero, `fetchpriority="high"`, evitar lazy en el LCP, CDN, fuentes críticas.
- INP: reducir JS de arranque, dividir tareas largas, evitar handlers costosos, usar `scheduler.yield()` cuando esté disponible.
- CLS: dimensiones de imagen, espacio reservado para ads/embeds, fuentes con métricas estables, no insertar contenido arriba.

**Regla de la colección.** No prometas “performance perfecta” por un Lighthouse de laboratorio. Field data manda.

## 3. Design Tokens Community Group Format 2025.10

**Qué es.** El formato de interoperabilidad para design tokens. Usa un árbol JSON con `$value`, `$type`, `$description` y alias con llaves.

```json
{
  "color": {
    "text": {
      "default": {
        "$type": "color",
        "$value": "{color.neutral.900}",
        "$description": "Texto principal"
      }
    }
  }
}
```

**Tipos.** `color`, `dimension`, `fontFamily`, `fontWeight`, `duration`, `cubicBezier`, `number`, `strokeStyle`, `border`, `transition`, `shadow`, `gradient`, `typography`.

**Capas.** Primitiva, semántica y componente. Los componentes consumen semántica.

**Cómo verificar.** El JSON es válido, los alias resuelven, las unidades son consistentes y el tema oscuro redefine solo semántica.

## 4. HTML, CSS y ARIA

- **HTML semántico primero.** Un `<button>` no necesita `role="button"`. Un `<a>` navega; un `<button>` ejecuta.
- **ARIA solo cuando falta semántica nativa.** Un `aria-label` no arregla un `<div>` clickeable.
- **CSS moderno.** Grid, flex, container queries, `clamp()`, logical properties, `:focus-visible`, `prefers-reduced-motion`, `color-scheme`.
- **Mejora progresiva.** La página funciona sin JS para el contenido crítico; el JS agrega interacción.
- **Soporte.** Definí la matriz de navegadores antes de usar una función; verificá en caniuse o MDN.

## 5. Formularios y autenticación

- **HTML autocomplete** para datos personales, dirección, pago y contraseñas.
- **Constraint Validation API** para validación nativa; mensajes propios si se usa `novalidate`.
- **Accesible Authentication (3.3.8).** Permitir pegar, autofill, gestores de contraseñas y códigos de un solo uso; no imponer pruebas cognitivas.
- **Redundant Entry (3.3.7).** Reutilizar datos ya ingresados en el mismo proceso.

## 6. Contenido y español

- **Sentence case** para labels, botones, badges y subtítulos.
- **FundéuRAE y RAE** para dudas ortográficas: mayúsculas, cargos, días, meses, siglas, números.
- **Formato numérico** consistente: moneda, decimales, porcentaje, unidades y fechas.
- **Lenguaje claro.** Frases cortas, voz activa, segunda persona, sin jerga innecesaria.

## 7. Investigación y medición

- **ISO 9241-11** define usabilidad como eficacia, eficiencia y satisfacción en un contexto de uso.
- **ISO 9241-210** define el diseño centrado en las personas.
- **HEART** ayuda a elegir métricas por objetivo.
- **A/B** requiere hipótesis, métrica primaria, guardrails, poder estadístico y duración mínima.
- **Ética.** Consentimiento, minimización de datos, anonimización y no manipulación.

## 8. Legal y privacidad (contexto)

- **GDPR** (UE) y leyes locales de protección de datos.
- **European Accessibility Act** (aplicación desde 2025 en la UE, con calendario por sector).
- **ADA / Section 508** (EE. UU.).
- **Ley de defensa del consumidor** y normas de comercio electrónico locales.

Este documento no es asesoría legal. Para cumplimiento, consultá a un especialista y auditá el producto completo.

## 9. Fecha de revisión

- **WCAG 2.2:** estable desde octubre de 2023.
- **Core Web Vitals:** INP desde marzo de 2024.
- **DTCG Format Module 2025.10:** publicado en octubre de 2025.
- **Biblioteca:** verificada en diciembre de 2026.

Revisión recomendada: cada 6 meses o cuando cambie una norma que afecte al producto.
