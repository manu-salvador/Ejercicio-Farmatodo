import fs from 'fs';
import path from 'path';
import type { ExecutionSummary, SummaryWriter } from '../model';

const ICON = { passed: '✅', failed: '❌', flaky: '⚠️', skipped: '⏭️' } as const;

export function renderMarkdown(summary: ExecutionSummary): string {
  const lines: string[] = [
    `# Resumen de ejecución – ambiente ${summary.environment.toUpperCase()}`,
    '',
    `Fecha: ${summary.startedAt.toLocaleString('es-AR')} · Duración: ${(summary.durationMs / 1000).toFixed(1)} s`,
    '',
    '| Ejecutados | ✅ Pasaron | ❌ Fallaron | ⚠️ Inestables | ⏭️ Omitidos |',
    '|:---:|:---:|:---:|:---:|:---:|',
    `| ${summary.total} | ${summary.passed} | ${summary.failed} | ${summary.flaky} | ${summary.skipped} |`,
    '',
  ];

  const failures = summary.scenarios.filter(s => s.status === 'failed');
  lines.push('## Escenarios fallidos', '');
  if (failures.length === 0) {
    lines.push('Ninguno 🎉', '');
  } else {
    for (const f of failures) {
      lines.push(`### ❌ ${f.suite} › ${f.title}`, '', '```', f.error ?? 'Sin detalle del error', '```', '');
    }
  }

  lines.push('## Detalle de todos los escenarios', '', '| Estado | Proyecto | Suite | Escenario | Duración |', '|---|---|---|---|---|');
  for (const s of summary.scenarios) {
    lines.push(`| ${ICON[s.status]} ${s.status} | ${s.project} | ${s.suite} | ${s.title.replace(/\|/g, '\\|')} | ${(s.durationMs / 1000).toFixed(1)} s |`);
  }
  return lines.join('\n') + '\n';
}

export class MarkdownSummaryWriter implements SummaryWriter {
  constructor(private readonly outputDir: string) {}

  write(summary: ExecutionSummary): void {
    fs.mkdirSync(this.outputDir, { recursive: true });
    const file = path.join(this.outputDir, `summary-${summary.environment}.md`);
    fs.writeFileSync(file, renderMarkdown(summary), 'utf-8');
    console.log(`📄 Reporte resumen: ${file}`);
  }
}
