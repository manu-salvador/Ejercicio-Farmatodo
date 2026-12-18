import type { Locator, Page } from '@playwright/test';

export class CountersPanel {
  readonly words: Locator;
  readonly characters: Locator;

  constructor(page: Page) {
    this.words = page.locator('#word_count');
    this.characters = page.locator('#character_count');
  }

  async getWordCount(): Promise<number> {
    return CountersPanel.toNumber(await this.words.innerText());
  }

  async getCharacterCount(): Promise<number> {
    return CountersPanel.toNumber(await this.characters.innerText());
  }

  private static toNumber(raw: string): number {
    return Number(raw.replace(/[^\d]/g, ''));
  }
}
