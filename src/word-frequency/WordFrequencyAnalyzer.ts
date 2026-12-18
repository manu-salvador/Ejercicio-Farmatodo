import type { CharacterCounter, TextAnalysis, Tokenizer, WordFrequency } from './contracts';

export class WordFrequencyAnalyzer {
  constructor(
    private readonly tokenizer: Tokenizer,
    private readonly characterCounter: CharacterCounter,
    private readonly locale: string = 'es',
  ) {}

  analyze(text: string): TextAnalysis {
    const words = this.tokenizer.tokenize(text);
    return {
      wordCount: words.length,
      characterCount: this.characterCounter.count(text),
      frequencies: this.sortByFrequency(this.countOccurrences(words)),
    };
  }

  private countOccurrences(words: string[]): Map<string, number> {
    const counts = new Map<string, number>();
    for (const word of words) {
      counts.set(word, (counts.get(word) ?? 0) + 1);
    }
    return counts;
  }

  private sortByFrequency(counts: Map<string, number>): WordFrequency[] {
    return [...counts.entries()]
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word, this.locale));
  }
}
