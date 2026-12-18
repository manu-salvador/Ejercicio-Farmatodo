import { test, expect } from '@playwright/test';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {
  BarHistogramFormatter,
  FileTextReader,
  PlainTextFormatter,
  StringTextReader,
  UnicodeWordTokenizer,
  VisibleCharacterCounter,
  WordFrequencyAnalyzer,
} from '../../src/word-frequency';

const PDF_EXAMPLE =
  'farmatodo farmatodo farmatodo farmatodo farmatodo cuida cuida tu salud\nfarmatodo cuida toda tu salud';

const createAnalyzer = () => new WordFrequencyAnalyzer(new UnicodeWordTokenizer(), new VisibleCharacterCounter());

test.describe('Punto 4 - Contador de frecuencia de palabras', () => {
  test.describe('Ejemplo del enunciado', () => {
    test('UT-01 - imprime exactamente la salida esperada', () => {
      const output = new PlainTextFormatter().format(createAnalyzer().analyze(PDF_EXAMPLE));

      expect(output).toBe(
        ['14 words', '99 characters', '', 'farmatodo: 6', 'cuida: 3', 'salud: 2', 'tu: 2', 'toda: 1'].join('\n'),
      );
    });

    test('UT-02 - lee el archivo data/sample.txt y da el mismo resultado', () => {
      const text = new FileTextReader(path.join(__dirname, '../../data/sample.txt')).read();
      const result = createAnalyzer().analyze(text);

      expect(result.wordCount).toBe(14);
      expect(result.characterCount).toBe(99);
    });
  });

  test.describe('Ordenamiento', () => {
    test('UT-03 - ordena por frecuencia descendente', () => {
      const result = createAnalyzer().analyze('a b b c c c');
      expect(result.frequencies.map(f => f.word)).toEqual(['c', 'b', 'a']);
    });

    test('UT-04 - en empate ordena alfabéticamente', () => {
      const result = createAnalyzer().analyze('zeta beta alfa beta zeta alfa');
      expect(result.frequencies).toEqual([
        { word: 'alfa', count: 2 },
        { word: 'beta', count: 2 },
        { word: 'zeta', count: 2 },
      ]);
    });

    test('UT-05 - el orden alfabético respeta acentos en español', () => {
      const result = createAnalyzer().analyze('ñandú nube árbol');
      expect(result.frequencies.map(f => f.word)).toEqual(['árbol', 'nube', 'ñandú']);
    });
  });

  test.describe('Conteo de caracteres', () => {
    const counter = new VisibleCharacterCounter();

    test('UT-06 - cuenta espacios pero no saltos de línea (LF)', () => {
      expect(counter.count('ab cd\nef')).toBe(7);
    });

    test('UT-07 - tampoco cuenta saltos de línea de Windows (CRLF)', () => {
      expect(counter.count('ab cd\r\nef\r\n')).toBe(7);
    });

    test('UT-08 - un emoji cuenta como 1 carácter', () => {
      expect(counter.count('hola 😀')).toBe(6);
    });
  });

  test.describe('Tokenización', () => {
    const tokenizer = new UnicodeWordTokenizer();

    test('UT-09 - no distingue mayúsculas de minúsculas', () => {
      expect(tokenizer.tokenize('Casa CASA casa')).toEqual(['casa', 'casa', 'casa']);
    });

    test('UT-10 - ignora la puntuación', () => {
      expect(tokenizer.tokenize('¡Hola, mundo! ¿Todo bien?')).toEqual(['hola', 'mundo', 'todo', 'bien']);
    });

    test('UT-11 - soporta acentos, ñ y números', () => {
      expect(tokenizer.tokenize('año 2026 canción')).toEqual(['año', '2026', 'canción']);
    });

    test('UT-12 - guiones y apóstrofes internos forman una sola palabra', () => {
      expect(tokenizer.tokenize("e-commerce don't")).toEqual(['e-commerce', "don't"]);
    });

    test('UT-13 - los emojis no son palabras', () => {
      expect(tokenizer.tokenize('hola 😀')).toEqual(['hola']);
    });
  });

  test.describe('Casos borde', () => {
    test('UT-14 - texto vacío', () => {
      expect(createAnalyzer().analyze('')).toEqual({ wordCount: 0, characterCount: 0, frequencies: [] });
    });

    test('UT-15 - solo espacios y saltos de línea', () => {
      const result = createAnalyzer().analyze('   \n  \n');
      expect(result.wordCount).toBe(0);
      expect(result.characterCount).toBe(5);
    });

    test('UT-16 - archivo inexistente devuelve un error claro', () => {
      expect(() => new FileTextReader('no-existe.txt').read()).toThrow('No se encontró el archivo');
    });

    test('UT-17 - archivo con codificación UTF-8 y acentos', () => {
      const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'wf-')), 'texto.txt');
      fs.writeFileSync(file, 'salud Salud SALUD\nfarmacia', 'utf-8');

      const result = createAnalyzer().analyze(new FileTextReader(file).read());

      expect(result.frequencies).toEqual([
        { word: 'salud', count: 3 },
        { word: 'farmacia', count: 1 },
      ]);
    });
  });

  test.describe('Principios SOLID', () => {
    test('UT-18 - los lectores son intercambiables (LSP)', () => {
      const file = path.join(__dirname, '../../data/sample.txt');
      const fromFile = createAnalyzer().analyze(new FileTextReader(file).read());
      const fromString = createAnalyzer().analyze(new StringTextReader(PDF_EXAMPLE).read());
      expect(fromFile).toEqual(fromString);
    });

    test('UT-19 - se puede inyectar otra regla de tokenización (DIP/OCP)', () => {
      const onlyLongWords = { tokenize: (t: string) => t.split(/\s+/).filter(w => w.length > 3) };
      const analyzer = new WordFrequencyAnalyzer(onlyLongWords, new VisibleCharacterCounter());
      expect(analyzer.analyze('el gato y el perro').wordCount).toBe(2);
    });

    test('UT-20 - el histograma con barras es un formato extra que no cambia el conteo', () => {
      const output = new BarHistogramFormatter().format(createAnalyzer().analyze(PDF_EXAMPLE));
      expect(output).toContain('14 words');
      expect(output).toMatch(/farmatodo:\s+6 ######$/m);
    });
  });
});
