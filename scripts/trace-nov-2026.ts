import { getCanonicalRules } from '../src/lib/operational/normalize';
import { evaluateQuery } from '../src/lib/operational/engine';
import { isServable } from '../src/lib/operational/visibility';

/**
 * @fileOverview Diagnostic trace for November 2026.
 * Verifies that DATED rules are correctly expanded and same-day events co-exist.
 */
async function runTrace() {
  const rules = getCanonicalRules().filter(isServable);
  const now = new Date('2026-10-25T00:00:00Z');

  console.log('--- OPERATIONAL ENGINE TRACE: NOV 2026 ---');
  
  const scenarios = [
    { cc: 'IN', name: 'India (Traveler)' },
    { cc: 'US', name: 'USA (Business)' },
    { cc: 'SG', name: 'Singapore (Traveler)' }
  ];

  for (const s of scenarios) {
    console.log(`\nScenario: ${s.name}`);
    const res = evaluateQuery(rules, { 
      destination: s.cc, 
      startDate: '2026-11-01', 
      endDate: '2026-11-15', 
      purpose: 'travel' 
    }, now);

    if (res.length === 0) {
      console.log('  [!] NO RESULTS RETURNED');
    } else {
      res.forEach(r => {
        const obsMark = r.is_observed ? ' [OBS]' : '';
        console.log(`  [${r.date}] ${r.name}${obsMark} (${r.jurisdiction.scope})`);
        console.log(`      ID: ${r.id}`);
      });
    }
  }
}

runTrace().catch(console.error);
