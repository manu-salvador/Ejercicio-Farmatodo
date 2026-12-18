import { test, expect } from '../fixtures';
import { keywordDensityScenarios, scenarioTitle, type ExpectedKeyword } from '../data/scenarios';
import type { KeywordEntry } from '../components/KeywordDensityPanel';

const describeTop = (top: readonly ExpectedKeyword[]) =>
  top.map(k => `${k.oneOf.join('|')}:${k.count}`).join(', ');

function assertTop(actual: KeywordEntry[], expected: readonly ExpectedKeyword[]): void {
  expect(actual, 'cantidad de palabras en el top').toHaveLength(expected.length);
  expected.forEach((exp, i) => {
    expect.soft(exp.oneOf, `palabra en la posición ${i + 1} (actual: "${actual[i].word}")`).toContain(actual[i].word);
    expect.soft(actual[i].count, `repeticiones de "${actual[i].word}" (posición ${i + 1})`).toBe(exp.count);
  });
  expect(new Set(actual.map(a => a.word)).size, 'palabras repetidas en el top').toBe(actual.length);
}

test.describe('Keyword Density - top 3 palabras más repetidas', () => {
  for (const scenario of keywordDensityScenarios) {
    test(scenarioTitle(scenario, describeTop(scenario.expectedTop)), async ({ wordCounterPage }) => {
      const panel = wordCounterPage.keywordDensity;

      await wordCounterPage.analyze(scenario.text);

      await expect(panel.rows.first().locator('.word')).toHaveText(
        new RegExp(`^\\s*(${scenario.expectedTop[0].oneOf.join('|')})\\s*$`),
      );

      assertTop(await panel.getTopKeywords(3), scenario.expectedTop);

      if (scenario.mustNotInclude) {
        const allWords = await panel.getAllWords();
        for (const word of scenario.mustNotInclude) {
          expect.soft(allWords, `"${word}" no debería aparecer en Keyword Density`).not.toContain(word);
        }
      }
    });
  }

  test('KD-07 - texto vacío → la lista queda vacía', async ({ wordCounterPage }) => {
    await wordCounterPage.analyze('hola hola mundo');
    await expect(wordCounterPage.keywordDensity.rows).not.toHaveCount(0);

    await wordCounterPage.editor.clear();

    await expect(wordCounterPage.keywordDensity.rows).toHaveCount(0);
  });
});
