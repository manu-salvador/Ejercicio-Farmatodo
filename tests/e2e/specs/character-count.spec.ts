import { test, expect } from '../fixtures';
import { characterCountScenarios, scenarioTitle } from '../data/scenarios';

test.describe('Conteo de caracteres', () => {
  for (const scenario of characterCountScenarios) {
    test(
      scenarioTitle(scenario, `${scenario.expectedCharacters} caracteres`),
      async ({ wordCounterPage }) => {
        await wordCounterPage.analyze(scenario.text);

        await expect(wordCounterPage.counters.characters).toHaveText(String(scenario.expectedCharacters));
      },
    );
  }
});
