import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { TextEditor } from '../components/TextEditor';
import { CountersPanel } from '../components/CountersPanel';
import { KeywordDensityPanel } from '../components/KeywordDensityPanel';

export class WordCounterPage extends BasePage {
  protected readonly path = '/';

  readonly editor: TextEditor;
  readonly counters: CountersPanel;
  readonly keywordDensity: KeywordDensityPanel;

  constructor(page: Page) {
    super(page);
    this.editor = new TextEditor(page);
    this.counters = new CountersPanel(page);
    this.keywordDensity = new KeywordDensityPanel(page);
  }

  protected async waitUntilReady(): Promise<void> {
    await this.editor.input.waitFor({ state: 'visible' });
  }

  async analyze(text: string): Promise<void> {
    await this.editor.write(text);
  }
}
