import type { ExecutionSummary, SummaryWriter } from '../model';

export class ConsoleSummaryWriter implements SummaryWriter {
  write(summary: ExecutionSummary): void {
    const line = '─'.repeat(60);
    const out: string[] = [
      '',
      line,
      ` RESUMEN (${summary.environment.toUpperCase()})  ` +
        `Ejecutados: ${summary.total} | Pasaron: ${summary.passed} | Fallaron: ${summary.failed}` +
        (summary.flaky ? ` | Inestables: ${summary.flaky}` : '') +
        (summary.skipped ? ` | Omitidos: ${summary.skipped}` : ''),
      line,
    ];
    for (const f of summary.scenarios.filter(s => s.status === 'failed')) {
      out.push(` ✗ ${f.suite} › ${f.title}`, `   ${(f.error ?? '').split('\n')[0]}`);
    }
    console.log(out.join('\n'));
  }
}
