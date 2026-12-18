import { test, expect } from '../fixtures';
import { scenarioTitle, wordCountScenarios } from '../data/scenarios';

test.describe('Conteo de palabras', () => {
  for (const scenario of wordCountScenarios) {
    test(scenarioTitle(scenario, `${scenario.expectedWords} palabras`), async ({ wordCounterPage }) => {
      await wordCounterPage.analyze(scenario.text);

      await expect(wordCounterPage.counters.words).toHaveText(String(scenario.expectedWords));
    });
  }
});
