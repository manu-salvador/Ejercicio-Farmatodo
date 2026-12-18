import fs from 'fs';
import type { ExecutionSummary, SummaryWriter } from '../model';
import { renderMarkdown } from './MarkdownSummaryWriter';

export class GitHubStepSummaryWriter implements SummaryWriter {
  write(summary: ExecutionSummary): void {
    const target = process.env.GITHUB_STEP_SUMMARY;
    if (!target) return;
    fs.appendFileSync(target, renderMarkdown(summary), 'utf-8');
  }
}
