# Design System — Portafolios 2027

Definición de foundations, estilo básico y themes del portafolios. Los componentes se definirán después de validar esta base en `design-preview.html`.

## 1. Principios visuales

* **Monótono con acento único:** 95% de la superficie en escala neutral (clara u oscura) y acento reservado para **naranja** (CTAs, links activos, estados de foco y detalles mínimos).
* **Superficies suaves:** esquinas redondeadas suaves (`rounded-lg`) y sombras sutiles para dar jerarquía sin recargar.
* **Ritmo compacto:** espaciado vertical moderado entre secciones para mantener fluidez en scroll.

## 2. Themes (Light / Dark)

Tema por defecto según la preferencia del sistema (`prefers-color-scheme`), con cambio manual mediante toggle. Tokens semánticos pensados para mapearse a variables CSS y Tailwind:

| Token | Light | Dark | Uso |
| :--- | :--- | :--- | :--- |
| `--bg` | `#FAFAFA` | `#0A0A0A` | Superficie principal (95%) |
| `--surface` | `#FFFFFF` | `#141414` | Superficies elevadas / tarjetas |
| `--surface-subtle` | `#F2F2F2` | `#1C1C1C` | Fondos secundarios, inputs, tags |
| `--border` | `#E5E5E5` | `#262626` | Bordes y separadores de 1px |
| `--text` | `#111111` | `#F5F5F5` | Texto principal |
| `--text-muted` | `#666666` | `#A3A3A3` | Texto secundario, metadata, etiquetas |
| `--accent` | `#CC3D00` | `#FF6A13` | Naranja internacional / signal ajustado por contraste |
| `--accent-hover` | `#B33400` | `#FF8533` | Estado hover del acento |
| `--accent-contrast` | `#FFFFFF` | `#0A0A0A` | Texto sobre fondo naranja |

### Ratios de contraste verificados (WCAG AA ≥ 4.5:1)

* **Light:** `#CC3D00` sobre `#FAFAFA` (**4.75:1**) · sobre `#FFFFFF` (**4.96:1**) · `#FFFFFF` sobre `#CC3D00` (**4.96:1**) · hover `#B33400` (**5.90:1** sobre `#FAFAFA` / **6.16:1** con `#FFFFFF`).
* **Dark:** `#FF6A13` sobre `#0A0A0A` (**6.90:1**) · sobre `#141414` (**6.42:1**) · `#0A0A0A` sobre `#FF6A13` (**6.90:1**) · hover `#FF8533` (**8.16:1** sobre `#0A0A0A`).

## 3. Tipografía

| Rol | Token | Familia | Uso |
| :--- | :--- | :--- | :--- |
| **Display** | `text-display` | `Geist Pixel` | Títulos principales, nombre, encabezados destacados |
| **Sans** | `text-sans` | `Geist` | Texto de lectura, descripciones, navegación, botones |
| **Mono** | `text-mono` | `Geist Mono` | Tags, fechas, metadata, etiquetas técnicas |

> Se utiliza la variante por defecto de `Geist Pixel`.

### Escala tipográfica (`base = 16px`, progresión tipo Major Third redondeada)

> Regla global (`:root`): `--heading-transform: uppercase` — todos los estilos `display` y `h1`–`h4` se renderizan siempre en mayúsculas (`text-transform: uppercase`).

| Token | `clamp()` (móvil → desktop) | Desktop (`rem` / `px`) | `line-height` | Familia | Transform | Uso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-display-xl` | `clamp(2.5rem, 6vw, 5rem)` | `5rem` / `80px` | `1.00` | `Geist Pixel` | `uppercase` | Nombre / titular principal |
| `--text-display-lg` | `clamp(2rem, 5vw, 4rem)` | `4rem` / `64px` | `1.05` | `Geist Pixel` | `uppercase` | Display secundario |
| `--text-h1` | `clamp(1.75rem, 4vw, 3rem)` | `3rem` / `48px` | `1.10` | `Geist Pixel` | `uppercase` | Título principal de sección |
| `--text-h2` | `clamp(1.5rem, 3vw, 2.25rem)` | `2.25rem` / `36px` | `1.15` | `Geist Pixel` | `uppercase` | Subtítulo de sección / categoría |
| `--text-h3` | `clamp(1.25rem, 2vw, 1.5rem)` | `1.5rem` / `24px` | `1.25` | `Geist Pixel` | `uppercase` | Título de bloque o proyecto |
| `--text-h4` | `clamp(1.125rem, 1.5vw, 1.25rem)` | `1.25rem` / `20px` | `1.35` | `Geist Pixel` | `uppercase` | Subtítulo menor |
| `--text-body-lg` | `1.125rem` | `1.125rem` / `18px` | `1.55` | `Geist` | `none` | Texto destacado / lead |
| `--text-body` | `1rem` | `1rem` / `16px` | `1.60` | `Geist` | `none` | Lectura principal |
| `--text-body-sm` | `0.875rem` | `0.875rem` / `14px` | `1.50` | `Geist` | `none` | Texto secundario |
| `--text-caption` | `0.75rem` | `0.75rem` / `12px` | `1.40` | `Geist` | `none` | Pies de foto y notas breves |
| `--text-meta` | `0.75rem` | `0.75rem` / `12px` | `1.40` | `Geist Mono` | `none` | Tags, fechas, metadata técnica |

## 4. Layout, responsive, spacing y ritmo vertical

* **Ancho máximo del contenedor:** `max-w-6xl` (`1152px`), centrado (recomendado para buena lectura y balance visual en portafolios; `max-w-7xl` / `1280px` queda disponible solo si alguna galería necesita más amplitud).
* **Padding horizontal (evita cortes en móvil):** `px-5 sm:px-6 md:px-10` (`20px` móvil / `24px` en `sm` / `40px` en `md+`).
* **Padding interno de cajas/tarjetas:** `p-4 md:p-6` (`16px` móvil / `24px` desktop).
* **Ritmo vertical (compacto):** `py-12 md:py-16` (`48px` / `64px`) entre secciones principales y `gap-4 md:gap-6` (`16px` / `24px`) como separación base entre bloques.

### Breakpoints (Tailwind) y grilla proporcional

| Rango | Breakpoint | Columnas | Gutter (`gap`) | Contenedor / Padding |
| :--- | :--- | :--- | :--- | :--- |
| **Móvil** | `< 640px` (base) | **4** (`grid-cols-4`) | `16px` (`gap-4`) | `100%` · `px-5` (`20px`) |
| **Tablet** | `md` (`≥ 768px`) | **8** (`md:grid-cols-8`) | `20px` (`md:gap-5`) | `100%` · `px-10` (`40px`) |
| **Desktop** | `lg` (`≥ 1024px`) | **12** (`lg:grid-cols-12`) | `24px` (`lg:gap-6`) | `max-w-6xl` (`1152px`) |
| **Wide** | `xl` (`≥ 1280px`) / `2xl` (`≥ 1536px`) | **12** | `24px` (`lg:gap-6`) | `max-w-6xl` (`1152px`) |

### Escala de spacing (base `4px`)

| Token | `rem` | `px` | Uso típico |
| :--- | :--- | :--- | :--- |
| `--space-1` | `0.25rem` | `4px` | Micro-separaciones (icono/texto, ajuste fino) |
| `--space-2` | `0.5rem` | `8px` | Entre tags, elementos inline |
| `--space-3` | `0.75rem` | `12px` | Padding compacto, label + input |
| `--space-4` | `1rem` | `16px` | Padding interno de tarjetas/cajas |
| `--space-6` | `1.5rem` | `24px` | Gap base entre bloques y columnas · `px-6` móvil |
| `--space-8` | `2rem` | `32px` | Separación entre sub-bloques |
| `--space-10` | `2.5rem` | `40px` | `px-10` escritorio |
| `--space-12` | `3rem` | `48px` | Ritmo vertical de sección en móvil (`py-12`) |
| `--space-16` | `4rem` | `64px` | Ritmo vertical de sección en escritorio (`py-16`) |
| `--space-20` | `5rem` | `80px` | Separación amplia puntual |

## 5. Radius, borders y sombras

### Escala de radius

| Token | `rem` | `px` | Uso típico |
| :--- | :--- | :--- | :--- |
| `--radius-none` | `0` | `0px` | Elementos sin redondeo (puntuales) |
| `--radius-sm` | `0.375rem` | `6px` | Tags, badges |
| `--radius-md` | `0.5rem` | `8px` | Base (`rounded-lg`): tarjetas, inputs, botones |
| `--radius-lg` | `0.75rem` | `12px` | Contenedores destacados / modales |
| `--radius-xl` | `1rem` | `16px` | Paneles grandes puntuales |
| `--radius-full` | `9999px` | — | Toggles e indicadores circulares |

### Escala de borders

| Token | Valor | Uso típico |
| :--- | :--- | :--- |
| `--border-0` | `0px` | Sin borde |
| `--border-1` | `1px` | Base: separadores, tarjetas, inputs, botones secundarios |
| `--border-2` | `2px` | Énfasis, foco visible (`focus-visible`) o elemento activo |
| `--border-4` | `4px` | Acentos gráficos o líneas estructurales marcadas |

### Otros elementos de surface y separadores

| Token | Light | Dark | Uso típico |
| :--- | :--- | :--- | :--- |
| `--surface-inset` | `#EBEBEB` | `#0F0F0F` | Pozos / áreas hundidas (contenedores de código, fondos de media) |
| `--surface-hover` | `#ECECEC` | `#1F1F1F` | Estado hover de superficies neutras |
| `--surface-accent` | `rgba(204, 61, 0, 0.08)` | `rgba(255, 106, 19, 0.12)` | Tinte sutil de acento (ej. badge destacado, callout) |
| `--surface-overlay` | `rgba(250, 250, 250, 0.85)` | `rgba(10, 10, 10, 0.85)` | Header fijo / backdrop con blur |
| `--border-strong` | `#CCCCCC` | `#3A3A3A` | Línea separadora con mayor presencia o hover de borde |
| `--divider` | `1px solid var(--border)` | `1px solid var(--border)` | Separador horizontal/vertical base |
| `--divider-dashed` | `1px dashed var(--border-strong)` | `1px dashed var(--border-strong)` | Separador editorial / secundario |
| `--divider-accent` | `2px solid var(--accent)` | `2px solid var(--accent)` | Línea de énfasis (ej. encabezado de sección o activo) |

### Tags (estilo no-pill)

Alternativas en `Geist Mono` (`--text-meta`, `uppercase`) sin forma de cápsula (`rounded-full`):

| Variante | Estilo visual |
| :--- | :--- |
| **Bracket** | `[ TAG ]` en texto mono, sin fondo |
| **Cuadrada / Técnica** | `border: 1px solid var(--border)`, `--radius-sm` (`6px`), fondo `--surface-subtle` |
| **Barra lateral** | `border-left: 2px solid var(--accent)`, fondo `--surface-subtle`, `--radius-none` |
| **Marcador cuadrado** | Cuadradito `5px × 5px` (`--accent`) + texto mono |

### Sombras suaves

* **Light:**
  * `--shadow-sm`: `0 1px 2px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.04)`
  * `--shadow-md`: `0 4px 12px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)`
* **Dark:**
  * `--shadow-sm`: `0 1px 2px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.03)`
  * `--shadow-md`: `0 6px 18px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.05)`

## 6. Iconografía social

Kit de isologos SVG sueltos (sin caja, sin texto), `20px × 20px`, color `--text` y hover en `--accent`:

* **X**
* **GitHub**
* **Instagram**
* **Email**

## 7. Estados base

* **`focus-visible`:** `outline: 2px solid var(--accent); outline-offset: 2px;` (navegación con teclado accesible).
* **`disabled`:** `opacity: 0.5; cursor: not-allowed;` sin efecto hover.
* **Transición base:** `150ms ease` para cambios de color, borde y sombra.

## 8. Componentes

Especificación base de los componentes (sin `ThemeToggle` por ahora; el tema sigue `prefers-color-scheme`):

### Navegación y layout
* **`Header`:** logo de estrella de 7 puntas a la izquierda + links ancla a `About`, `Projects` y `Contact` a la derecha. Fondo `--surface-overlay` con blur sutil y separador inferior `--divider`.
* **`Footer`:** basado en la estructura de `refe_footer.png` pero usando los separadores del sistema:
  * Separador superior (`--divider-accent` / `--divider`).
  * Debajo, **3 columnas centradas** (`grid-cols-1 md:grid-cols-3`): cada una con un isologo monocromático arriba + texto breve (1–2 líneas) y enlace subrayado (hover en `--accent`).

### UI base
* **`SectionHeading`:**
  * `H1` (`--text-h1`, `Geist Pixel`, `uppercase`) para cada sección principal.
  * `H2` (`--text-h2`, `Geist Pixel`, `uppercase`) para el título de cada proyecto.
  * `body` (`--text-body`, `Geist`) para el desarrollo o descripción del proyecto.
* **`Button`:**
  * **Primario:** fondo `--accent`, texto `--accent-contrast`, hover `--accent-hover`, `--radius-md`, `--shadow-sm`.
  * **Secundario:** fondo `--surface`, borde `--border-1` `--border`, texto `--text`, hover `--surface-hover`, `--radius-md`, `--shadow-sm`.
* **`Tag`:** las 4 variantes no-pill (`bracket`, `cuadrada`, `barra lateral`, `marcador cuadrado`) disponibles para referenciar skills o metadata.

### Proyectos y medios
* **`ProjectCard`:**
  * Grilla: **ancho completo en móvil** (`col-span-4`) y **4 o 6 columnas en desktop** (`lg:col-span-4` o `lg:col-span-6`) según el peso del proyecto.
  * Superficie `--surface`, borde `--border-1` `--border`, `--radius-md`, `--shadow-sm` (hover `--shadow-md`).
  * Contenido: imagen optimizada, título (`H2`), desarrollo breve (`body`) y tags opcionales.
* **`VideoPlayer`:**
  * Centrado ocupando **8 columnas en desktop** (`lg:col-span-8 lg:col-start-3`) y **ancho completo en móvil** (`col-span-4`).
  * Etiqueta `<video>` nativa con URL de Cloudflare R2, `poster` local optimizado y `preload="metadata"`, borde `--border-1` `--border`, `--radius-md`.

### Contacto
* **`ContactForm`:** layout **split** en desktop (`lg:grid-cols-12`, apilado en móvil):
  * **Columna izquierda (`lg:col-span-5`):** título (ej. *"Contame de tu proyecto"*) + breve texto de acompañamiento debajo.
  * **Columna derecha (`lg:col-span-7`):** formulario simple con:
    * **Nombre** (requerido)
    * **Email** (requerido)
    * **Contacto telefónico** (opcional)
    * **Mensaje** (requerido)
    * Campo honeypot oculto anti-spam, botón primario de envío y feedback de estados (enviando / enviado / error).
