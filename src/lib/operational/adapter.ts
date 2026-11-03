'use server';
/**
 * @fileOverview Operational Data Adapter
 * 
 * PHASE 3: Connects UI to the Temporal Engine.
 */

import { getSource } from './source';
import { evaluateQuery, resolveNow } from './engine';
import { OperationalQuery, OperationalResult } from './types';
import { dedupeByEvent } from './visibility';

export async function getOperationalImpact(query: OperationalQuery): Promise<OperationalResult> {
  const now = resolveNow();
  const timestamp = now.toISOString();
  const source = getSource();
  const status = await source.getStatus();

  if (!status.available) {
    return {
      status: 'source_unavailable',
      records: [],
      query_context: query,
      metadata: { timestamp, source_connected: false, now_resolved: timestamp }
    };
  }

  try {
    // 1. Get the Canonical Rules
    const canonicalRules = await source.getCanonicalRules();

    // 2. Evaluate against the Temporal Engine
    const matches = evaluateQuery(canonicalRules, query, now);
    
    // Apply Event-based deduplication where records leave the engine
    const dedupedMatches = dedupeByEvent(matches);

    return {
      status: dedupedMatches.length > 0 ? 'results_found' : 'no_matching_records',
      records: dedupedMatches,
      query_context: query,
      metadata: { 
        timestamp, 
        source_connected: true,
        version: status.version,
        now_resolved: timestamp
      }
    };

  } catch (e) {
    console.error('Operational Adapter Error:', e);
    return {
      status: 'error',
      records: [],
      query_context: query,
      metadata: { timestamp, source_connected: true, now_resolved: timestamp }
    };
  }
}
