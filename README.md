# Ejercicio técnico QA – Farmatodo

Solución del ejercicio técnico para el puesto de **Ingeniero de Calidad – QA** (Epidata / Farmatodo).

| Punto | Qué es | Dónde está |
|---|---|---|
| 1 | Suite E2E sobre [wordcounter.net](https://wordcounter.net/) + reporte resumen | `tests/e2e/`, `reporters/` |
| 2 | Reporte de fallas de wordcounter.net | [`docs/reporte-fallas.md`](docs/reporte-fallas.md) |
| 3 | Reporte de UX de farmatodo.com | [`docs/reporte-ux.md`](docs/reporte-ux.md) |
| 4 | Contador de frecuencia de palabras | `src/word-frequency/`, `tests/unit/` |

**Stack:** Playwright · TypeScript · Node.js · GitHub Actions.

---

## Requisitos

- Node.js 18 o superior (recomendado 20 LTS)
- Git
- Opcional: Visual Studio Code con la extensión **Playwright Test for VSCode** (el repo la recomienda al abrirlo)

## Instalación

```bash
git clone https://github.com/manu-salvador/Ejercicio-Farmatodo.git
cd Ejercicio-Farmatodo
npm ci
npx playwright install chromium
```

## Cómo ejecutar

| Comando | Qué hace |
|---|---|
| `npm test` | Corre todo (unitarios + E2E) en el ambiente por defecto (INT) |
| `npm run test:int` | Corre todo contra **INT** |
| `npm run test:uat` | Corre todo contra **UAT** |
| `npm run test:e2e:int` / `npm run test:e2e:uat` | Solo la suite E2E del punto 1 |
| `npm run test:unit` | Solo los tests unitarios del punto 4 |
| `npm run word-frequency` | Ejecuta el algoritmo del punto 4 con `data/sample.txt` |
| `npm run word-frequency:bars` | Igual, con un histograma de barras |
| `npm run report` | Abre el último reporte HTML de Playwright |
| `npm run typecheck` | Chequeo de tipos de TypeScript |

Para correr el algoritmo con otro archivo:

```bash
npx tsx src/word-frequency/cli.ts ruta/al/archivo.txt
npx tsx src/word-frequency/cli.ts ruta/al/archivo.txt --bars
```

Para excluir los escenarios que fallan por bugs conocidos:

```bash
npx playwright test --project=e2e --grep-invert @bug
```

## Reportes

Después de cada ejecución se generan:

| Reporte | Ubicación |
|---|---|
| **Resumen obligatorio** (ejecutados, pasados, fallidos y descripción del error) | `reports/summary-<ambiente>.md` y `.json`, y en la consola |
| Reporte HTML de Playwright (traza, captura y video de los fallos) | `playwright-report/<ambiente>/` |
| Evidencias de los fallos | `test-results/<ambiente>/` |

En GitHub Actions el resumen también se publica en la página de cada ejecución, y los reportes se suben como artifacts.

---

## Ambientes: INT y UAT

La configuración vive en [`config/environments.ts`](config/environments.ts). Se elige con la variable `TEST_ENV` (`int` por defecto).

| | INT | UAT |
|---|---|---|
| URL | https://wordcounter.net | https://wordcounter.net |
| Timeout de acciones | 10 s | 15 s |
| Timeout de aserciones | 7 s | 10 s |
| Reintentos | 0 | 1 |

- **Supuesto:** wordcounter.net tiene una sola URL pública, así que ambos ambientes apuntan al mismo sitio. En un proyecto real cada uno tendría su URL.
- La URL se puede pisar con la variable `BASE_URL`, local o desde GitHub.
- Un ambiente inválido corta la ejecución con un error claro, para no correr contra algo inesperado.

En PowerShell:

```powershell
$env:TEST_ENV="uat"; npx playwright test
```

## Integración continua (GitHub Actions)

Workflow: [`.github/workflows/qa-tests.yml`](.github/workflows/qa-tests.yml)

- **Cuándo corre:** en cada push y pull request a `main` (contra INT), y a mano desde la pestaña **Actions → QA Tests → Run workflow**, eligiendo INT o UAT.
- **Jobs:**
  1. `unit`: chequeo de tipos, tests unitarios del punto 4 y ejecución del algoritmo con el ejemplo.
  2. `e2e`: suite del punto 1 contra el ambiente elegido. Solo corre si `unit` pasó.
- **GitHub Environments:** el job E2E usa los environments `int` y `uat` del repo. Ahí se puede definir la variable `BASE_URL` y reglas de aprobación para UAT (*Settings → Environments*).
- **Artifacts:** reporte HTML, resumen y evidencias de cada ejecución (14 días).

---

## Arquitectura y principios SOLID

```
├── config/
│   └── environments.ts          # Ambientes INT / UAT
├── src/word-frequency/          # Punto 4
│   ├── contracts.ts             # Interfaces: TextReader, Tokenizer, CharacterCounter, OutputFormatter
│   ├── FileTextReader.ts        # Lectura de archivo (y StringTextReader para tests)
│   ├── UnicodeWordTokenizer.ts  # Separa palabras (acentos, ñ, Unicode)
│   ├── VisibleCharacterCounter.ts
│   ├── WordFrequencyAnalyzer.ts # Cuenta y ordena
│   ├── formatters.ts            # Salida exacta del enunciado y con barras
│   └── cli.ts                   # Composition root: arma las dependencias
├── tests/
│   ├── e2e/                     # Punto 1
│   │   ├── pages/               # BasePage, WordCounterPage
│   │   ├── components/          # TextEditor, CountersPanel, KeywordDensityPanel
│   │   ├── fixtures/            # Inyección de page objects y ambiente
│   │   ├── data/                # Escenarios data-driven
│   │   └── specs/               # word-count, character-count, keyword-density
│   └── unit/                    # Punto 4
├── reporters/                   # Reporte resumen
│   ├── SummaryReporter.ts
│   ├── model.ts
│   └── writers/                 # Consola, Markdown, JSON, GitHub Step Summary
├── docs/                        # Puntos 2 y 3
└── .github/workflows/           # CI
```

| Principio | Cómo se aplica |
|---|---|
| **S** – Responsabilidad única | Cada clase hace una cosa: leer el archivo, tokenizar, contar caracteres, analizar, formatear. En E2E, la página se divide en componentes (editor, contadores, keyword density). El reporter junta resultados y los *writers* los escriben. |
| **O** – Abierto/cerrado | Casos nuevos se agregan en `tests/e2e/data/scenarios.ts` sin tocar los specs. Un formato de salida nuevo es otro `OutputFormatter`. Un destino de reporte nuevo es otro `SummaryWriter`. Un ambiente nuevo es una entrada en `environments.ts`. |
| **L** – Sustitución de Liskov | `FileTextReader` y `StringTextReader` son intercambiables (test `UT-18`). Cualquier `SummaryWriter` o `OutputFormatter` reemplaza a otro. |
| **I** – Segregación de interfaces | Interfaces chicas (`Tokenizer`, `CharacterCounter`, `TextReader`, `OutputFormatter`, `SummaryWriter`). Los tests usan solo el componente de la página que necesitan. |
| **D** – Inversión de dependencias | `WordFrequencyAnalyzer` recibe el tokenizador y el contador por constructor (test `UT-19`). Los tests reciben la página y el ambiente por fixtures. El reporter recibe sus writers. |

---

## Punto 1 – Suite E2E

Valida en wordcounter.net, con la configuración por defecto:

- **Número de palabras** (`WC-01` a `WC-11`): texto simple, espacios múltiples, saltos de línea, puntuación, acentos y ñ, números, guiones, apóstrofes, texto vacío, solo espacios y el ejemplo del enunciado.
- **Número de caracteres** (`CC-01` a `CC-09`): espacios, saltos de línea, puntuación, acentos, vacío, solo espacios, ejemplo del enunciado y emojis.
- **Top 3 de Keyword Density** (`KD-01` a `KD-07`): ejemplo del enunciado con empate, mayúsculas y minúsculas, puntuación, exclusión de palabras comunes, menos de 3 palabras, orden por repeticiones y lista vacía.

Decisiones técnicas:

- **Esperas:** se usan aserciones con reintento automático (`toHaveText`, `toHaveCount`), nunca esperas fijas.
- **Disparo del recálculo:** el sitio recalcula en el evento `keyup`, por eso el editor hace `fill()` y luego presiona `End`.
- **Estabilidad:** se bloquea la publicidad de terceros y se cierra automáticamente el banner de cookies si aparece.
- **Empates en el top 3:** cada posición acepta cualquiera de las palabras empatadas, porque el sitio no define un orden para los empates.
- **Valores esperados:** son los correctos según el requerimiento, no los que muestra el sitio. El escenario `CC-09` **falla a propósito** por el defecto `BUG-01` y aparece en el reporte con su error. Tiene el tag `@bug` para poder excluirlo.

## Punto 4 – Contador de frecuencia de palabras

```text
$ npm run word-frequency
14 words
99 characters

farmatodo: 6
cuida: 3
salud: 2
tu: 2
toda: 1
```

### Reglas

- Una palabra es una secuencia de letras o números Unicode. Soporta acentos, ñ y otros alfabetos.
- No distingue mayúsculas de minúsculas.
- La puntuación y los emojis no son palabras. Los guiones y apóstrofes internos sí forman parte de la palabra (`e-commerce`, `don't`).
- Los caracteres incluyen espacios y excluyen los saltos de línea (`\n` y `\r\n`). Un emoji cuenta como 1 carácter.
- Orden: frecuencia descendente y, en empate, alfabético (con reglas del español).

### Complejidad computacional

Con **n** = cantidad de caracteres del texto y **k** = cantidad de palabras únicas:

| Paso | Tiempo | Memoria |
|---|---|---|
| Tokenizar (una pasada con expresión regular) | O(n) | O(n) para la lista de palabras |
| Contar ocurrencias con un `Map` (inserción y búsqueda O(1) promedio) | O(n) | O(k) |
| Contar caracteres | O(n) | O(1) adicional |
| Ordenar las palabras únicas | O(k log k) | O(k) |
| **Total** | **O(n + k log k)** | **O(n)** |

Como k nunca supera la cantidad de palabras, en el peor caso (todas distintas) queda **O(n log n)**. En textos reales k crece mucho más lento que n, así que domina el O(n) de la lectura.

## Supuestos generales

- Se usa siempre la configuración por defecto de wordcounter.net (por ejemplo, "Include common words in word density count" desactivado).
- Se validan las 3 primeras palabras de la pestaña **x1** de Keyword Density, la que viene seleccionada por defecto.
- Los saltos de línea no se cuentan como caracteres, ni en el sitio ni en el punto 4.
