import fs from 'fs';
import type { TextReader } from './contracts';

export class FileTextReader implements TextReader {
  constructor(private readonly filePath: string) {}

  read(): string {
    if (!fs.existsSync(this.filePath)) {
      throw new Error(`No se encontró el archivo: ${this.filePath}`);
    }
    return fs.readFileSync(this.filePath, 'utf-8');
  }
}

export class StringTextReader implements TextReader {
  constructor(private readonly text: string) {}

  read(): string {
    return this.text;
  }
}
