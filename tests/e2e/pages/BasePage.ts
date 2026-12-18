import type { Page } from '@playwright/test';

export abstract class BasePage {
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await this.registerOverlayHandlers();
    await this.page.goto(this.path, { waitUntil: 'domcontentloaded' });
    await this.waitUntilReady();
  }

  protected abstract waitUntilReady(): Promise<void>;

  private async registerOverlayHandlers(): Promise<void> {
    const consentButton = this.page.locator('.fc-cta-consent, #onetrust-accept-btn-handler');
    await this.page.addLocatorHandler(consentButton, async locator => {
      await locator.first().click();
    });
  }
}
