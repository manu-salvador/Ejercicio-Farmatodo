import type { Tokenizer } from './contracts';

export class UnicodeWordTokenizer implements Tokenizer {
  private static readonly WORD_PATTERN = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;

  tokenize(text: string): string[] {
    return text.toLocaleLowerCase().match(UnicodeWordTokenizer.WORD_PATTERN) ?? [];
  }
}
