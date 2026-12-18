import type { Locator, Page } from '@playwright/test';

export class TextEditor {
  readonly input: Locator;

  constructor(page: Page) {
    this.input = page.locator('textarea#box');
  }

  async write(text: string): Promise<void> {
    await this.input.fill(text);
    await this.input.press('End');
  }

  async clear(): Promise<void> {
    await this.write('');
  }
}
