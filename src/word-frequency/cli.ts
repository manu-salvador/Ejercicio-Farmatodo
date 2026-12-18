import { FileTextReader } from './FileTextReader';
import { UnicodeWordTokenizer } from './UnicodeWordTokenizer';
import { VisibleCharacterCounter } from './VisibleCharacterCounter';
import { WordFrequencyAnalyzer } from './WordFrequencyAnalyzer';
import { BarHistogramFormatter, PlainTextFormatter } from './formatters';
import type { OutputFormatter } from './contracts';

function main(argv: string[]): void {
  const args = argv.slice(2);
  const filePath = args.find(a => !a.startsWith('--')) ?? 'data/sample.txt';
  const formatter: OutputFormatter = args.includes('--bars')
    ? new BarHistogramFormatter()
    : new PlainTextFormatter();

  const reader = new FileTextReader(filePath);
  const analyzer = new WordFrequencyAnalyzer(new UnicodeWordTokenizer(), new VisibleCharacterCounter());

  console.log(formatter.format(analyzer.analyze(reader.read())));
}

try {
  main(process.argv);
} catch (error) {
  console.error((error as Error).message);
  process.exit(1);
}
