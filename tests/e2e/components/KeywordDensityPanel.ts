import type { Locator, Page } from '@playwright/test';

export interface KeywordEntry {
  readonly word: string;
  readonly count: number;
}

export class KeywordDensityPanel {
  readonly rows: Locator;

  constructor(page: Page) {
    this.rows = page.locator('#kwd-accordion-data a.list-group-item');
  }

  async getTopKeywords(limit = 3): Promise<KeywordEntry[]> {
    const entries: KeywordEntry[] = [];
    const total = Math.min(await this.rows.count(), limit);

    for (let i = 0; i < total; i++) {
      const row = this.rows.nth(i);
      const word = ((await row.locator('.word').textContent()) ?? '').trim();
      const badge = (await row.locator('.badge').textContent()) ?? '';
      entries.push({ word, count: KeywordDensityPanel.parseCount(badge) });
    }
    return entries;
  }

  async getAllWords(): Promise<string[]> {
    return (await this.rows.locator('.word').allTextContents()).map(w => w.trim());
  }

  private static parseCount(badge: string): number {
    const match = badge.trim().match(/^(\d+)/);
    if (!match) throw new Error(`No se pudo leer la cantidad del badge: "${badge}"`);
    return Number(match[1]);
  }
}
