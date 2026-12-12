---
name: diseno-editorial-servicios-ig
description: >-
  Establece las reglas obligatorias de dirección de arte, sistema cromático
  corporativo, arquitectura visual editorial y lineamientos de marca para todo
  el proyecto web de SERVICIOS IG SAS (Doctor Agua). Activar siempre antes de
  diseñar, crear, rediseñar o editar cualquier página, sección, componente UI,
  documento PDF, hoja de estilos o copia de interfaz en este repositorio.
---

# Dirección de Arte y Diseño Editorial — SERVICIOS IG SAS (Doctor Agua)

Este skill define el estándar visual obligatorio del proyecto. Su propósito es
asegurar una estética editorial de agencia de arquitectura e ingeniería
ambiental —rigurosa, sobria y verificable— eliminando por completo los patrones
visuales genéricos de páginas generadas por IA.

---

## 1. Reglas Anti-Cliché de IA (Prohibiciones Explícitas)

Ningún archivo TSX, CSS, PDF o pieza de copy puede infringir estas reglas:

1. **Sin estética neón ni efectos artificiales:** prohibido usar gradientes
   neón, tonos morados/violetas, azul eléctrico saturado o fondos con "glow"
   difuminado (`blur-3xl` decorativo, halos radiales de color o texto con
   gradiente).
2. **Sin tarjetas genéricas infladas:** prohibido estructurar la interfaz con
   mosaicos repetitivos de tarjetas con bordes muy redondeados (`rounded-2xl`,
   `rounded-3xl`), sombras pesadas (`shadow-xl`, `shadow-2xl`) o íconos
   encerrados en círculos de colores repetitivos.
3. **Cero emojis en la interfaz:** prohibido usar emojis en titulares, botones,
   listas, alertas o badges técnicos. Toda la iconografía debe ser técnica,
   lineal y consistente usando `lucide-react` (`strokeWidth={1.5}` a `1.75`).
4. **Sin centrado sistemático:** prohibido centrar todo el contenido por
   defecto. Priorizar alineación a la izquierda, grillas asimétricas de 12
   columnas y jerarquía tipográfica marcada.
5. **Cero copy de relleno:** prohibido utilizar frases vacías o promocionales
   genéricas como *"soluciones innovadoras"*, *"líderes en el mercado"*, *"tu
   mejor aliado"* o *"calidad garantizada"*. Todo texto debe ser técnico,
   concreto y verificable (normas, actas, parámetros medidos, tiempos y
   alcance real).

---

## 2. Estética Editorial y Ritmo Visual

Referencia visual: **diseño editorial suizo y reportes técnicos/ambientales de
alto nivel**.

- **Espacio negativo generoso:** separar secciones principales con padding
  vertical amplio (`py-24` a `py-32`) para que la información respire.
- **Arquitectura de líneas y radios precisos:**
  - Usar líneas divisorias finas de `1px` (`border-ig-mid/25` o
    `divide-ig-mid/25`) en lugar de cajas apiladas.
  - Limitar radios de esquina a geometría contenida: **`rounded-sm` o
    `rounded-md` máximo** en contenedores, inputs, botones y fotografías.
  - Evitar sombras pesadas; priorizar separación por plano de color (`#FFFFFF`,
    `#F8FBFD`, `#EBF5FA`) y filetes de `1px`.
- **Jerarquía tipográfica marcada:**
  - **Titulares (`H1`, `H2`):** `Plus Jakarta Sans` en pesos `600`/`700`,
    `tracking-tight` (`-0.025em` a `-0.03em`), interlineado compacto
    (`leading-[1.06]` a `leading-[1.12]`) y `text-balance`.
  - **Subtítulos técnicos con numeración editorial:** acompañar cada sección
    con un indicador técnico en mayúsculas pequeñas
    (`text-xs uppercase tracking-[0.18em] font-medium text-ig-primary` o
    `text-ig-slate`), utilizando numeración editorial consistente:
    - `01 / PROPÓSITO`
    - `02 / SERVICIOS`
    - `03 / NORMATIVA`
    - `04 / SECTORES Y COBERTURA`
    - `05 / COTIZACIÓN TÉCNICA`
  - **Cuerpo y datos:** `Inter` en pesos `400`/`500`, ancho de lectura máximo
    `65ch` y `tabular-nums` en códigos de certificado, NIT, fechas, capacidades
    en `m³` y cloro residual en `mg/L`.
- **Tratamiento de fotografías del páramo (`/images/paramo/`):**
  - Mostrar las fotografías limpias, con color natural del agua, musgos y
    montaña del altiplano cundiboyacense.
  - Prohibido aplicar filtros artificiales (duotonos, saturación forzada, tintes
    completos) u overlays oscuros pesados sobre toda la imagen.
  - Cuando haya texto sobre fotografía, restringir el degradado de legibilidad
    exclusivamente a la franja que respalda el texto, dejando el paisaje natural
    libre y luminoso.

---

## 3. Sistema Cromático Corporativo (SERVICIOS IG)

Usar exclusivamente esta paleta en tokens Tailwind, variables CSS y documentos
PDF generados por la aplicación:

| Token | Hex | Rol obligatorio |
|---|---|---|
| `ig-primary` | `#0B84C6` | Primario corporativo: acciones clave, numeración editorial, enlaces activos y énfasis de marca |
| `ig-abyss` | `#08263A` | Azul profundo de lectura y estructura: titulares `H1`–`H4`, texto principal, botones sólidos de alta jerarquía y footer |
| `ig-mid` | `#47A7D8` | Onda media: líneas divisorias finas (`border-ig-mid/25`), acentos técnicos y gráficos lineales |
| `ig-sky` | `#83C3E6` | Onda glaciar: acentos sutiles sobre fondo `ig-abyss`, etiquetas de apoyo en modo oscuro |
| `ig-mist` | `#EBF5FA` | Superficie niebla limpia: bandas alternas de sección, cintillos normativos y paneles informativos |
| `ig-surface` | `#F8FBFD` | Lienzo claro secundario: tablas operativas, formularios técnicos y bloques de lectura extensa |
| `ig-slate` | `#4A606E` | Texto secundario: párrafos de apoyo, pies de foto, metadatos y encabezados de tabla |
| Blanco puro | `#FFFFFF` | Fondo base principal y superficies de máximo contraste |

### Reglas de contraste y uso cromático
- Garantizar contraste mínimo **WCAG AA (≥ 4.5:1)** en texto corriente y
  controles.
- Nunca usar `ig-sky` (`#83C3E6`) ni `ig-mid` (`#47A7D8`) como color de texto
  pequeño sobre fondos claros; reservarlos para filetes, iconos sutiles o texto
  sobre `ig-abyss` (`#08263A`).
- Mantener alternancia sobria de superficies entre secciones (`#FFFFFF` →
  `ig-mist` → `ig-surface` → `ig-abyss`) para definir el ritmo sin depender de
  tarjetas flotantes.

---

## 4. Coexistencia de Marca y Consistencia Institucional

- **Jerarquía de marcas:**
  - **`SERVICIOS IG SAS`** es la firma titular de ingeniería sanitaria
    respaldada por la **Secretaría Distrital de Salud de Bogotá** mediante el
    **Concepto Sanitario Favorable — Acta `SQ07C-006270`** (expedido el 12 de
    mayo de 2026).
  - **`Doctor Agua`** es su línea comercial especializada en protección hídrica
    y salubridad (lavado y desinfección de tanques de agua potable,
    mantenimiento de sistemas hidroneumáticos/motobombas y montajes
    hidráulicos).
- **Aplicación obligatoria:**
  - En encabezados, certificados PDF, portales de validación (`/validar`) y
    esquemas SEO/JSON-LD deben coexistir ambas referencias con claridad: la
    propuesta cercana y reconocible de **Doctor Agua** respaldada siempre por la
    autoridad legal y técnica de **SERVICIOS IG SAS**.
  - Respetar el NAP canónico en header, footer, metadatos y documentos:
    `Servicios IG SAS - Doctor Agua | Tel: 317 538 7333 | Bogotá D.C. | serviciosig.co`.
  - Mantener consistencia normativa en todo soporte técnico: **Decreto 1575 de
    2007**, **Resolución 2190 de 1991** y periodicidad obligatoria de **6
    meses**.

---

## 5. Lista de Verificación Obligatoria Antes de Entregar UI

Antes de dar por terminada cualquier modificación de diseño o interfaz, validar:

1. **Auditoría anti-cliché:** confirmar cero emojis, cero `rounded-2xl`/`rounded-3xl`,
   cero `shadow-xl`, cero gradientes neón/morados y cero frases de relleno.
2. **Ritmo y grilla:** verificar alineación principal a la izquierda, grillas
   asimétricas de 12 columnas, divisores `1px` (`border-ig-mid/25`), espaciado
   vertical `py-24`–`py-32` y encabezados con numeración editorial (`01 / ...`).
3. **Fidelidad cromática:** comprobar que todos los colores provienen del
   sistema `ig-primary`, `ig-abyss`, `ig-mid`, `ig-sky`, `ig-mist`,
   `ig-surface`, `ig-slate` y `#FFFFFF`.
4. **Fotografía limpia:** confirmar que las imágenes de `/images/paramo/`
   conservan sus colores naturales, sin overlays oscuros pesados ni atributos
   `alt` genéricos.
5. **Coexistencia y compilación:** validar la presencia coherente de
   `SERVICIOS IG SAS` (Acta `SQ07C-006270`) junto a `Doctor Agua`, y ejecutar
   `npx tsc --noEmit` y `npm run build` sin errores.
