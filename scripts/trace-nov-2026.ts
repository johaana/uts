import { getCanonicalRules } from '../src/lib/operational/normalize';
import { evaluateQuery } from '../src/lib/operational/engine';
import { isServable, dedupeByEvent } from '../src/lib/operational/visibility';

/**
 * @fileOverview Diagnostic trace for November 2026.
 * Verifies that DATED rules are correctly expanded and same-day events co-exist.
 * Applies production-grade deduplication to ensure the trace reflects the final API/UI output.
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
    const matches = evaluateQuery(rules, { 
      destination: s.cc, 
      startDate: '2026-11-01', 
      endDate: '2026-11-15', 
      purpose: 'travel' 
    }, now);

    // Apply production deduplication logic
    const res = dedupeByEvent(matches);

    if (res.length === 0) {
      console.log('  [!] NO RESULTS RETURNED');
    } else {
      res.forEach(r => {
        const obsMark = r.is_observed ? ' [OBS]' : '';
        const cidMark = r.canonical_event_id ? ` (CID: ${r.canonical_event_id})` : ' (No CID)';
        console.log(`  [${r.date}] ${r.name}${obsMark} (${r.jurisdiction.scope})${cidMark}`);
        console.log(`      Winning ID: ${r.id}`);
        console.log(`      Confidence: ${r.confidence} | Source: ${r.evidence.source_name || 'Listed'}`);
      });
    }
  }
}

runTrace().catch(console.error);
