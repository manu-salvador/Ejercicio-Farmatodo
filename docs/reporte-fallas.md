# Punto 2 – Reporte de fallas: wordcounter.net

> **Entorno de la exploración:** https://wordcounter.net/ con la configuración por defecto · Navegador Chromium (desktop) · Windows · 18/12/2026.
>
> **Pendiente antes de entregar:** reproducir cada hallazgo en tu equipo, completar navegador y versión exactos y adjuntar la captura en `docs/evidencias/`.

## Resumen

| ID | Título | Tipo | Severidad | Test automatizado |
|---|---|---|---|---|
| BUG-01 | El contador de caracteres cuenta un emoji como 2 caracteres | Defecto | Media | `CC-09` (falla) |
| BUG-02 | Los emojis no cuentan como palabras, pero aparecen como palabra clave en Keyword Density | Defecto | Media | — |
| MEJ-01 | Keyword Density no excluye las palabras comunes en español | Mejora | Media | — |
| MEJ-02 | Las palabras de una letra y los números quedan fuera de Keyword Density sin avisar | Mejora | Baja | — |

---

### BUG-01 – El contador de caracteres cuenta un emoji como 2 caracteres

| Campo | Detalle |
|---|---|
| Tipo | Defecto |
| Severidad | Media: el dato principal que ofrece la herramienta es incorrecto |
| Prioridad | Media |
| Frecuencia | 100 % reproducible |
| Test automatizado | `character-count.spec.ts › CC-09 - un emoji cuenta como 1 carácter` |

**Precondiciones:** configuración por defecto, área de texto vacía.

**Pasos para reproducir:**
1. Ingresar a https://wordcounter.net/
2. Escribir en el área de texto: `hola 😀`

**Resultado esperado:** `6 characters` (4 letras + 1 espacio + 1 emoji).
**Resultado actual:** `7 characters`.

**Evidencia:** `docs/evidencias/BUG-01.png` *(agregar)*

**Posible causa:** el conteo usa la longitud del string en unidades UTF-16 (`string.length`). Los emojis ocupan dos unidades (par sustituto). Contar *code points* o *grapheme clusters* (`Intl.Segmenter`) lo resolvería.

---

### BUG-02 – Los emojis no cuentan como palabras, pero aparecen como palabra clave en Keyword Density

| Campo | Detalle |
|---|---|
| Tipo | Defecto (inconsistencia entre secciones) |
| Severidad | Media |
| Prioridad | Baja |
| Frecuencia | 100 % reproducible |

**Pasos para reproducir:**
1. Ingresar a https://wordcounter.net/
2. Escribir: `hola 😀 😀 😀`

**Resultado esperado:** el criterio debería ser el mismo en todo el sitio. Si el emoji no es una palabra para el contador, tampoco debería figurar en Keyword Density (o al revés).

**Resultado actual:**
- El contador muestra `1 word`.
- Keyword Density muestra `😀` como la palabra más repetida, con `3 (75%)`, y `hola` con `1 (25%)`. Los porcentajes se calculan sobre 4 "palabras", mientras el contador dice que hay 1.

**Evidencia:** `docs/evidencias/BUG-02.png` *(agregar)*

---

### MEJ-01 – Keyword Density no excluye las palabras comunes en español

| Campo | Detalle |
|---|---|
| Tipo | Oportunidad de mejora |
| Severidad | Media para usuarios hispanohablantes |

**Pasos para reproducir:**
1. Ingresar a https://wordcounter.net/ (por defecto "Include common words in word density count" está desactivado).
2. Escribir: `el perro de la casa de la familia de la ciudad`

**Situación actual:** el top de Keyword Density es `de: 3`, `la: 3` y `el: 1`. Las palabras comunes en inglés (`the`, `and`, `with`) sí se excluyen, pero las del español no.

**Propuesta:** detectar el idioma del texto o permitir elegirlo, y aplicar la lista de palabras comunes de ese idioma.

**Beneficio:** el análisis de densidad sería útil para textos en español (por ejemplo, para SEO de un ecommerce), que hoy queda tapado por artículos y preposiciones.

---

### MEJ-02 – Las palabras de una letra y los números quedan fuera de Keyword Density sin avisar

| Campo | Detalle |
|---|---|
| Tipo | Oportunidad de mejora |
| Severidad | Baja |

**Pasos para reproducir:**
1. Escribir: `b a c b a c` → el contador muestra `6 words`, pero Keyword Density queda vacío.
2. Escribir: `tengo 3 perros` → el contador muestra `3 words`, pero `3` no figura en Keyword Density.

**Situación actual:** el usuario ve palabras contadas que no aparecen en la densidad, sin ninguna explicación.

**Propuesta:** aclarar con un texto de ayuda o un tooltip qué se excluye de Keyword Density (palabras de una letra, números, palabras comunes).

**Beneficio:** evita que el usuario piense que la herramienta funciona mal.

---

## Para seguir explorando (no confirmado)

- **Persistencia del texto:** el sitio guarda el texto en el `localStorage` del navegador (clave `text`). Verificar si al recargar la página el texto sigue ahí. En una computadora compartida puede exponer información privada. Si se confirma, documentarlo como MEJ-03.

## Supuestos

- Se usa siempre la configuración por defecto del sitio, como pide el enunciado.
- Los saltos de línea no cuentan como caracteres (es el comportamiento actual del sitio y el criterio del punto 4).
- "e-commerce" cuenta como 1 palabra y "don't" como 1 palabra.
