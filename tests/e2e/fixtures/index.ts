import { test as base, expect } from '@playwright/test';
import { loadEnvironment, type EnvironmentConfig } from '../../../config/environments';
import { WordCounterPage } from '../pages/WordCounterPage';

const AD_HOSTS = /googlesyndication|doubleclick|adservice|googletagservices|amazon-adsystem|adnxs|criteo|taboola/;

interface Fixtures {
  environment: EnvironmentConfig;
  wordCounterPage: WordCounterPage;
}

export const test = base.extend<Fixtures>({
  environment: async ({}, use) => {
    await use(loadEnvironment());
  },

  wordCounterPage: async ({ page, environment }, use) => {
    if (environment.blockAds) {
      await page.route(AD_HOSTS, route => route.abort());
    }
    const wordCounterPage = new WordCounterPage(page);
    await wordCounterPage.open();
    await use(wordCounterPage);
  },
});

export { expect };
