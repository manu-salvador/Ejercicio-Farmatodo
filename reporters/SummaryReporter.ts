import type { FullResult, Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import type { ExecutionSummary, ScenarioResult, ScenarioStatus, SummaryWriter } from './model';
import { ConsoleSummaryWriter } from './writers/ConsoleSummaryWriter';
import { GitHubStepSummaryWriter } from './writers/GitHubStepSummaryWriter';
import { JsonSummaryWriter } from './writers/JsonSummaryWriter';
import { MarkdownSummaryWriter } from './writers/MarkdownSummaryWriter';

interface SummaryReporterOptions {
  environment?: string;
  outputDir?: string;
}

const stripAnsi = (text: string) => text.replace(/\u001b\[[0-9;]*m/g, '');

export default class SummaryReporter implements Reporter {
  private readonly results = new Map<string, ScenarioResult>();
  private readonly environment: string;
  private readonly writers: SummaryWriter[];
  private startedAt = new Date();

  constructor(options: SummaryReporterOptions = {}, writers?: SummaryWriter[]) {
    this.environment = options.environment ?? process.env.TEST_ENV ?? 'int';
    const outputDir = options.outputDir ?? 'reports';
    this.writers = writers ?? [
      new ConsoleSummaryWriter(),
      new MarkdownSummaryWriter(outputDir),
      new JsonSummaryWriter(outputDir),
      new GitHubStepSummaryWriter(),
    ];
  }

  onBegin(): void {
    this.startedAt = new Date();
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    this.results.set(test.id, {
      project: test.parent.project()?.name ?? '',
      suite: test.parent.title,
      title: test.title,
      status: SummaryReporter.toStatus(test.outcome()),
      durationMs: result.duration,
      error: result.error ? SummaryReporter.describeError(result) : undefined,
    });
  }

  onEnd(result: FullResult): void {
    const scenarios = [...this.results.values()];
    if (scenarios.length === 0) return;
    const count = (status: ScenarioStatus) => scenarios.filter(s => s.status === status).length;

    const summary: ExecutionSummary = {
      environment: this.environment,
      startedAt: this.startedAt,
      durationMs: result.duration,
      total: scenarios.length,
      passed: count('passed'),
      failed: count('failed'),
      flaky: count('flaky'),
      skipped: count('skipped'),
      scenarios,
    };

    for (const writer of this.writers) writer.write(summary);
  }

  printsToStdio(): boolean {
    return false;
  }

  private static toStatus(outcome: ReturnType<TestCase['outcome']>): ScenarioStatus {
    switch (outcome) {
      case 'expected':
        return 'passed';
      case 'flaky':
        return 'flaky';
      case 'skipped':
        return 'skipped';
      default:
        return 'failed';
    }
  }

  private static describeError(result: TestResult): string {
    return result.errors
      .map(e => stripAnsi(e.message ?? e.value ?? 'Error desconocido'))
      .map(msg => msg.split('\n').filter(l => !/^\s+at /.test(l)).slice(0, 12).join('\n').trim())
      .join('\n\n');
  }
}
