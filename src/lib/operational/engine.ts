/**
 * @fileOverview Phase 4 Temporal Engine.
 * Implements Purpose-Aware Advice and Canonical Recurrence Expansion.
 */

import { 
  CanonicalRule, 
  DateIntelligenceRecord, 
  OperationalQuery, 
  HolidayRule,
  UserPurpose,
  ObservedStrategy
} from './types';
import { 
  format, 
  addDays, 
  getDay, 
  parseISO,
  getYear
} from 'date-fns';

/**
 * Returns a UTC-deterministic Date object representing today.
 * Returns the current date in production.
 */
export function resolveNow(): Date {
  return new Date();
}

/**
 * Calculates Easter Sunday for a given year (Meeus/Jones/Butcher algorithm).
 */
export function getEaster(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Evaluates canonical rules against a query window.
 */
export function evaluateQuery(rules: CanonicalRule[], query: OperationalQuery, now: Date): DateIntelligenceRecord[] {
  const queryStart = query.startDate;
  const queryEnd = query.endDate;
  const results: DateIntelligenceRecord[] = [];

  rules.forEach(rule => {
    if (!rule.purpose_relevance.includes(query.purpose)) return;
    if (rule.jurisdiction.country_code !== query.destination) return;

    // 1. Expand recurring rules (formula-based)
    if (rule.temporal_kind === "recurring" && rule.rule_definition) {
      const startYear = getYear(parseISO(queryStart));
      const endYear = getYear(parseISO(queryEnd));
      
      for (let y = startYear; y <= endYear; y++) {
        const instances = expandRecurrence(rule.rule_definition, y);
        instances.forEach(inst => {
          if (inst.date >= queryStart && inst.date <= queryEnd) {
            results.push(materialize(rule, inst.date, query.purpose, inst.kind === 'observed', inst.nominal));
          }
        });
      }
    } 
    // 2. Expand explicit dated rules (map-based)
    else if (rule.temporal_kind === "dated" && rule.rule_definition) {
      const startYear = getYear(parseISO(queryStart));
      const endYear = getYear(parseISO(queryEnd));
      
      for (let y = startYear; y <= endYear; y++) {
        const nominal = rule.rule_definition.dates?.[y];
        if (nominal) {
          if (nominal >= queryStart && nominal <= queryEnd) {
            results.push(materialize(rule, nominal, query.purpose));
          }
          
          if (rule.rule_definition.observed_strategy && rule.rule_definition.observed_strategy !== "none") {
            const observed = applyObservedStrategy(nominal, rule.rule_definition.observed_strategy);
            if (observed && observed !== nominal && observed >= queryStart && observed <= queryEnd) {
              results.push(materialize(rule, observed, query.purpose, true, nominal));
            }
          }
        }
      }
    }
    // 3. Handle standing policies
    else if (rule.temporal_kind === "standing") {
      if (matchStanding(rule, queryStart, queryEnd)) {
        // Standing policies are rendered at the start of the query window or their valid_from date
        results.push(materialize(rule, rule.valid_from || queryStart, query.purpose));
      }
    }
    // 4. Handle direct event instances
    else if (rule.temporal_kind === "event" && rule.date) {
      if (rule.date >= queryStart && rule.date <= queryEnd) {
        results.push(materialize(rule, rule.date, query.purpose));
      }
    }
  });

  return results.sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Transforms a CanonicalRule into a Date-Specific Instance.
 * Ensures the three intelligence layers (Cultural, Practical, Operational) flow correctly.
 */
function materialize(
  rule: CanonicalRule, 
  date: string, 
  purpose: UserPurpose, 
  isObserved: boolean = false,
  nominalDate?: string
): DateIntelligenceRecord {
  const mapping: Record<string, string> = {
    travel: 'traveler',
    business: 'corporate',
    workforce: 'corporate',
    study: 'study'
  };

  const adviceKey = mapping[purpose] || purpose;
  
  const materializedName = isObserved 
    ? `${rule.name}${rule.jurisdiction.country_code === 'SG' ? ' (In Lieu)' : ' (Observed)'}`
    : rule.name;

  const baseId = `${rule.rule_id}__${rule.jurisdiction.country_code}__${date}`;
  const materializedId = isObserved ? `${baseId}_OBS` : baseId;

  // Finalize consequences with mandatory advice fields
  const finalizedConsequences = { ...rule.consequences };
  
  // Explicitly construct the advice object to ensure all required strings are present
  const sourceAdvice = rule.consequences.advice;

  if (sourceAdvice && sourceAdvice.traveler && sourceAdvice.study && sourceAdvice.corporate) {
    finalizedConsequences.advice = {
      traveler: sourceAdvice.traveler,
      study: sourceAdvice.study,
      corporate: sourceAdvice.corporate
    };
  } else {
    // If incomplete, default to the base implication for all purposes
    finalizedConsequences.advice = {
      traveler: rule.consequences.implication,
      study: rule.consequences.implication,
      corporate: rule.consequences.implication
    };
  }

  if (isObserved) {
    finalizedConsequences.advice.traveler = `[Substitute Holiday] ${finalizedConsequences.advice.traveler}`;
    finalizedConsequences.advice.study = `[Substitute Holiday] ${finalizedConsequences.advice.study}`;
    finalizedConsequences.advice.corporate = `[Substitute Holiday] ${finalizedConsequences.advice.corporate}`;
  }

  return {
    ...rule,
    id: materializedId,
    name: materializedName,
    date,
    is_observed: isObserved,
    nominal_date: nominalDate,
    observed_of: isObserved ? `${rule.rule_id}__${rule.jurisdiction.country_code}__${nominalDate}` : undefined,
    consequences: finalizedConsequences
  };
}

function matchStanding(rule: CanonicalRule, start: string, end: string): boolean {
  const validFrom = rule.valid_from || "1900-01-01";
  const validTo = rule.valid_to || "9999-12-31";
  return validFrom <= end && validTo >= start;
}

/**
 * Expands a rule definition into nominal and observed dates for a year.
 */
export function expandRecurrence(rule: HolidayRule, year: number): Array<{ date: string, kind: 'nominal' | 'observed', nominal?: string }> {
  const results: Array<{ date: string, kind: 'nominal' | 'observed', nominal?: string }> = [];
  let nominal: string | null = null;

  if (rule.kind === "fixed") {
    if (rule.month !== undefined && rule.day !== undefined) {
      nominal = `${year}-${String(rule.month).padStart(2, '0')}-${String(rule.day).padStart(2, '0')}`;
    }
  }
  else if (rule.kind === "dated") {
    nominal = rule.dates?.[year] || null;
  }
  else if (rule.kind === "nth") {
    if (rule.month !== undefined && rule.dow !== undefined && rule.n !== undefined) {
      const date = getNthWeekday(year, rule.month, rule.dow, rule.n);
      nominal = date ? format(date, 'yyyy-MM-dd') : null;
    }
  }
  else if (rule.kind === "easter") {
    const easter = getEaster(year);
    const date = addDays(easter, rule.offset || 0);
    nominal = format(date, 'yyyy-MM-dd');
  }

  if (nominal) {
    results.push({ date: nominal, kind: 'nominal' });
    
    if (rule.observed_strategy && rule.observed_strategy !== "none") {
      const observed = applyObservedStrategy(nominal, rule.observed_strategy);
      if (observed && observed !== nominal) {
        results.push({ date: observed, kind: 'observed', nominal });
      }
    }
  }
  
  return results;
}

function applyObservedStrategy(date: string, strategy: ObservedStrategy): string | null {
  const d = parseISO(date + 'T00:00:00');
  const day = getDay(d); // 0=Sun, 6=Sat

  if (strategy === "if_sunday_then_monday") {
    if (day === 0) return format(addDays(d, 1), 'yyyy-MM-dd');
  }
  else if (strategy === "if_weekend_then_monday") {
    if (day === 0) return format(addDays(d, 1), 'yyyy-MM-dd');
    if (day === 6) return format(addDays(d, 2), 'yyyy-MM-dd');
  }
  else if (strategy === "us_federal") {
    if (day === 0) return format(addDays(d, 1), 'yyyy-MM-dd'); // Sun -> Mon
    if (day === 6) return format(addDays(d, -1), 'yyyy-MM-dd'); // Sat -> Fri
  }
  
  return null;
}

function getNthWeekday(year: number, month: number, dow: number, n: number): Date | null {
  if (n > 0) {
    const start = new Date(Date.UTC(year, month - 1, 1));
    let currentDow = start.getUTCDay();
    const dayOffset = ((dow - currentDow + 7) % 7) + (n - 1) * 7;
    const result = addDays(start, dayOffset);
    return result.getUTCMonth() === month - 1 ? result : null;
  } else {
    const lastDay = new Date(Date.UTC(year, month, 0));
    let currentDow = lastDay.getUTCDay();
    const dayOffset = (currentDow - dow + 7) % 7;
    const result = addDays(lastDay, -dayOffset);
    return result;
  }
}
