import type { CharacterCounter } from './contracts';

export class VisibleCharacterCounter implements CharacterCounter {
  count(text: string): number {
    return [...text.replace(/[\r\n]/g, '')].length;
  }
}
