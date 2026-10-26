import fs from 'node:fs';
import { getCanonicalRules } from '../src/lib/operational/normalize';
import { isServable } from '../src/lib/operational/visibility';

/**
 * Generates an authoritative coverage audit.
 * Measures Nominal Rules vs Template Placeholders.
 */
async function generateReport() {
  const all = getCanonicalRules();
  const out: Record<string, any> = {};

  all.forEach(r => {
    const cc = r.jurisdiction.country_code;
    const stats = (out[cc] ||= { 
      servable: 0, 
      placeholders: 0, 
      dated_rules: 0, 
      years: new Set<number>(),
      sourced_rules: 0,
      unsourced: 0
    });

    if (!isServable(r)) {
      stats.placeholders++;
      return;
    }

    stats.servable++;
    if (r.temporal_kind === 'recurring' && r.rule_definition?.kind === 'dated') {
      stats.dated_rules++;
      Object.keys(r.rule_definition.dates ?? {}).forEach(y => stats.years.add(Number(y)));
    }

    if (r.evidence?.source_name) {
      stats.sourced_rules++;
    } else {
      stats.unsourced++;
    }
  });

  const finalReport = Object.fromEntries(
    Object.entries(out).map(([cc, s]: any) => [
      cc, 
      { ...s, years: [...s.years].sort() }
    ])
  );

  const outputPath = 'docs/coverage-report.json';
  if (!fs.existsSync('docs')) fs.mkdirSync('docs', { recursive: true });
  
  fs.writeFileSync(outputPath, JSON.stringify({
    generated_at: new Date().toISOString(),
    inventory: finalReport
  }, null, 2));

  console.log(`--- COVERAGE REPORT GENERATED: ${outputPath} ---`);
  console.log(JSON.stringify(finalReport, null, 2));
}

generateReport().catch(console.error);
