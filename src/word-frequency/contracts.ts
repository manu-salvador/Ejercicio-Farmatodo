export interface WordFrequency {
  readonly word: string;
  readonly count: number;
}

export interface TextAnalysis {
  readonly wordCount: number;
  readonly characterCount: number;
  readonly frequencies: readonly WordFrequency[];
}

export interface TextReader {
  read(): string;
}

export interface Tokenizer {
  tokenize(text: string): string[];
}

export interface CharacterCounter {
  count(text: string): number;
}

export interface OutputFormatter {
  format(analysis: TextAnalysis): string;
}
