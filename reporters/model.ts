export type ScenarioStatus = 'passed' | 'failed' | 'flaky' | 'skipped';

export interface ScenarioResult {
  readonly project: string;
  readonly suite: string;
  readonly title: string;
  readonly status: ScenarioStatus;
  readonly durationMs: number;
  readonly error?: string;
}

export interface ExecutionSummary {
  readonly environment: string;
  readonly startedAt: Date;
  readonly durationMs: number;
  readonly total: number;
  readonly passed: number;
  readonly failed: number;
  readonly flaky: number;
  readonly skipped: number;
  readonly scenarios: readonly ScenarioResult[];
}

export interface SummaryWriter {
  write(summary: ExecutionSummary): void;
}
