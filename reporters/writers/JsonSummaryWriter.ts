import fs from 'fs';
import path from 'path';
import type { ExecutionSummary, SummaryWriter } from '../model';

export class JsonSummaryWriter implements SummaryWriter {
  constructor(private readonly outputDir: string) {}

  write(summary: ExecutionSummary): void {
    fs.mkdirSync(this.outputDir, { recursive: true });
    const file = path.join(this.outputDir, `summary-${summary.environment}.json`);
    fs.writeFileSync(file, JSON.stringify(summary, null, 2), 'utf-8');
  }
}
