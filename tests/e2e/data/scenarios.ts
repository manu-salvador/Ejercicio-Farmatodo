export interface BaseScenario {
  readonly id: string;
  readonly description: string;
  readonly text: string;
  readonly knownBug?: string;
}

export interface WordCountScenario extends BaseScenario {
  readonly expectedWords: number;
}

export interface CharacterCountScenario extends BaseScenario {
  readonly expectedCharacters: number;
}

export interface ExpectedKeyword {
  readonly oneOf: readonly string[];
  readonly count: number;
}

export interface KeywordDensityScenario extends BaseScenario {
  readonly expectedTop: readonly ExpectedKeyword[];
  readonly mustNotInclude?: readonly string[];
}

const PDF_EXAMPLE =
  'farmatodo farmatodo farmatodo farmatodo farmatodo cuida cuida tu salud\nfarmatodo cuida toda tu salud';

export const wordCountScenarios: readonly WordCountScenario[] = [
  { id: 'WC-01', description: 'texto simple', text: 'hola mundo', expectedWords: 2 },
  { id: 'WC-02', description: 'espacios múltiples entre palabras', text: 'hola    mundo', expectedWords: 2 },
  { id: 'WC-03', description: 'saltos de línea simples y dobles', text: 'hola\nmundo\n\nchau', expectedWords: 3 },
  { id: 'WC-04', description: 'puntuación pegada a las palabras', text: 'hola, mundo.', expectedWords: 2 },
  { id: 'WC-05', description: 'acentos y ñ', text: 'año canción', expectedWords: 2 },
  { id: 'WC-06', description: 'números como palabras', text: 'tengo 3 perros', expectedWords: 3 },
  { id: 'WC-07', description: 'palabra con guion', text: 'e-commerce', expectedWords: 1 },
  { id: 'WC-08', description: 'contracción con apóstrofe', text: "don't stop", expectedWords: 2 },
  { id: 'WC-09', description: 'texto vacío', text: '', expectedWords: 0 },
  { id: 'WC-10', description: 'solo espacios', text: '     ', expectedWords: 0 },
  { id: 'WC-11', description: 'ejemplo del enunciado (punto 4)', text: PDF_EXAMPLE, expectedWords: 14 },
];

export const characterCountScenarios: readonly CharacterCountScenario[] = [
  { id: 'CC-01', description: 'texto simple con espacio', text: 'hola mundo', expectedCharacters: 10 },
  { id: 'CC-02', description: 'los espacios múltiples cuentan', text: 'hola    mundo', expectedCharacters: 13 },
  { id: 'CC-03', description: 'los saltos de línea no cuentan', text: 'hola\nmundo\n\nchau', expectedCharacters: 13 },
  { id: 'CC-04', description: 'la puntuación cuenta', text: 'hola, mundo.', expectedCharacters: 12 },
  { id: 'CC-05', description: 'acentos y ñ cuentan como 1 carácter', text: 'año canción', expectedCharacters: 11 },
  { id: 'CC-06', description: 'texto vacío', text: '', expectedCharacters: 0 },
  { id: 'CC-07', description: 'solo espacios', text: '     ', expectedCharacters: 5 },
  { id: 'CC-08', description: 'ejemplo del enunciado (punto 4)', text: PDF_EXAMPLE, expectedCharacters: 99 },
  {
    id: 'CC-09',
    description: 'un emoji cuenta como 1 carácter',
    text: 'hola 😀',
    expectedCharacters: 6,
    knownBug: 'BUG-01',
  },
];

export const keywordDensityScenarios: readonly KeywordDensityScenario[] = [
  {
    id: 'KD-01',
    description: 'top 3 del ejemplo del enunciado (empate en el 3er puesto)',
    text: PDF_EXAMPLE,
    expectedTop: [
      { oneOf: ['farmatodo'], count: 6 },
      { oneOf: ['cuida'], count: 3 },
      { oneOf: ['salud', 'tu'], count: 2 },
    ],
  },
  {
    id: 'KD-02',
    description: 'agrupa mayúsculas y minúsculas como la misma palabra',
    text: 'Casa casa CASA perro Perro gato',
    expectedTop: [
      { oneOf: ['casa'], count: 3 },
      { oneOf: ['perro'], count: 2 },
      { oneOf: ['gato'], count: 1 },
    ],
  },
  {
    id: 'KD-03',
    description: 'ignora la puntuación al agrupar',
    text: 'hola, hola. hola! mundo; mundo? chau',
    expectedTop: [
      { oneOf: ['hola'], count: 3 },
      { oneOf: ['mundo'], count: 2 },
      { oneOf: ['chau'], count: 1 },
    ],
  },
  {
    id: 'KD-04',
    description: 'excluye palabras comunes en inglés (configuración por defecto)',
    text: 'the cat and the cat and the cat with the dog and the bird',
    expectedTop: [
      { oneOf: ['cat'], count: 3 },
      { oneOf: ['bird', 'dog'], count: 1 },
      { oneOf: ['bird', 'dog'], count: 1 },
    ],
    mustNotInclude: ['the', 'and', 'with'],
  },
  {
    id: 'KD-05',
    description: 'muestra menos de 3 palabras si el texto tiene menos distintas',
    text: 'solo solo',
    expectedTop: [{ oneOf: ['solo'], count: 2 }],
  },
  {
    id: 'KD-06',
    description: 'el orden respeta la cantidad de repeticiones',
    text: 'uno dos dos tres tres tres cuatro cuatro cuatro cuatro',
    expectedTop: [
      { oneOf: ['cuatro'], count: 4 },
      { oneOf: ['tres'], count: 3 },
      { oneOf: ['dos'], count: 2 },
    ],
  },
];

export function scenarioTitle(s: BaseScenario, expectation: string): string {
  const bugTag = s.knownBug ? ` @bug ${s.knownBug}` : '';
  return `${s.id} - ${s.description} → ${expectation}${bugTag}`;
}
