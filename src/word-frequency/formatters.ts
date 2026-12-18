import type { OutputFormatter, TextAnalysis } from './contracts';

export class PlainTextFormatter implements OutputFormatter {
  format(analysis: TextAnalysis): string {
    return [
      `${analysis.wordCount} words`,
      `${analysis.characterCount} characters`,
      '',
      ...analysis.frequencies.map(({ word, count }) => `${word}: ${count}`),
    ].join('\n');
  }
}

export class BarHistogramFormatter implements OutputFormatter {
  constructor(private readonly barChar: string = '#') {}

  format(analysis: TextAnalysis): string {
    const width = Math.max(0, ...analysis.frequencies.map(f => f.word.length));
    return [
      `${analysis.wordCount} words`,
      `${analysis.characterCount} characters`,
      '',
      ...analysis.frequencies.map(
        ({ word, count }) => `${`${word}:`.padEnd(width + 1)} ${String(count).padStart(3)} ${this.barChar.repeat(count)}`,
      ),
    ].join('\n');
  }
}
