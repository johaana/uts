
/**
 * @fileOverview Authoritative Holidays Data (2026–2028).
 * Fully normalized global registry with primary researched sources.
 */
import { ObservedStrategy, UserPurpose, HolidayRule, ConfidenceTier, HolidayStatus, DateState } from '../types';

const ALL_PURPOSES: UserPurpose[] = ["travel", "business", "study", "workforce", "logistics"];

function fixed(month: number, day: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string, advice?: any): HolidayRule {
  return { 
    kind: "fixed", month, day, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: (confidence === 'unverified' ? 'awaiting_verification' : 'confirmed') as DateState, 
    holiday_status: hStatus || "observance",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    advice: advice || undefined,
    version_info: { version: "v4.2.8", verified_at: "2026-10-28" }
  };
}

function nthWeekday(month: number, dow: number, n: number, name: string, type: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string, advice?: any): HolidayRule {
  return { 
    kind: "nth", month, dow, n, name, aliases: aliases || [], type: type || "public", 
    purpose_relevance: ALL_PURPOSES, status: "confirmed", 
    holiday_status: hStatus || "observance",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    advice: advice || undefined,
    version_info: { version: "v4.2.8", verified_at: "2026-10-28" }
  };
}

function dated(dates: Record<number, string>, name: string, type: any, status?: any, confidence?: ConfidenceTier, evidence?: any, strategy?: ObservedStrategy, hStatus?: HolidayStatus, aliases?: string[], region?: string, advice?: any): HolidayRule {
  return { 
    kind: "dated", dates, name, aliases: aliases || [], type: type || "public", 
    status: (typeof status === 'string' && ['confirmed', 'estimated', 'awaiting_verification', 'provisional'].includes(status) ? status : "confirmed") as any, 
    holiday_status: hStatus || "observance",
    confidence: (typeof confidence === 'string' ? confidence : "unsourced") as ConfidenceTier, 
    purpose_relevance: ALL_PURPOSES,
    evidence: (typeof confidence === 'object' ? confidence : evidence) || undefined, 
    observed_strategy: strategy || "none",
    region: region || undefined,
    advice: advice || undefined,
    version_info: { version: "v4.2.8", verified_at: "2026-10-28" }
  };
}

// --- PRIMARY SOURCE REPOSITORY ---
const MOM_SG = { source_name: "Ministry of Manpower Singapore", source_url: "https://www.mom.gov.sg/employment-practices/public-holidays", evidence_reviewed: true };
const OPM_US = { source_name: "U.S. Office of Personnel Management", source_url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/", evidence_reviewed: true };
const DOPT_IN = { source_name: "Dept of Personnel \u0026 Training (DoPT), Govt of India", source_url: "https://fnpo.org/files/Holiday_2026.pdf", evidence_reviewed: true };
const CAG_IN_2026 = { source_name: "Comptroller and Auditor General of India, 2026 Holiday List", source_url: "https://cag.gov.in/uploads/media/Holiday-List-2026-069521fe6f358d0-89936988.pdf", evidence_reviewed: true };
const CAO_JP = { source_name: "Cabinet Office, Government of Japan", source_url: "https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html", evidence_reviewed: true };
const SERVICE_FR = { source_name: "Service-Public France", source_url: "https://www.service-public.fr/particuliers/vosdroits/F2405", evidence_reviewed: true };
const BMI_DE = { source_name: "BMI Germany", source_url: "https://www.bmi.bund.de/EN/topics/constitution/state-symbols/national-holidays/national-holidays-node.html", evidence_reviewed: true };
const BOE_ES = { source_name: "Bolet\u00edn Oficial del Estado (BOE) Spain", source_url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-21667", evidence_reviewed: true };
const BOE_ES_2027 = { source_name: "Bolet\u00edn Oficial del Estado (BOE) Spain \u2014 2027 Resolution", source_url: "https://www.boe.es/eli/es/res/2026/10/08/%281%29", evidence_reviewed: true };
const CH_FED = { source_name: "ch.ch - Federal Swiss Public Holidays", source_url: "https://www.ch.ch/en/work/working-hours-and-rest-periods/public-holidays/", evidence_reviewed: true };
const MGI_BR = { source_name: "Minist\u00e9rio da Gest\u00e3o (MGI) Brazil", source_url: "https://www.gov.br/gestao/pt-br/acesso-a-informacao/institucional/atos-normativos/2026/2026-portarias", evidence_reviewed: true };
const MGI_BR_2026 = { source_name: "Minist\u00e9rio da Gest\u00e3o (MGI) Brazil \u2014 Portaria 11.460 \u0026 8.821", source_url: "https://www.gov.br/gestao/pt-br/acesso-a-informacao/institucional/atos-normativos/2026/2026-portarias", evidence_reviewed: true };
const DOF_MX = { source_name: "Diario Oficial de la Federaci\u00f3n (DOF) Mexico", source_url: "https://www.dof.gob.mx/", evidence_reviewed: true };
const SETNEG_ID_2027 = { source_name: "State Secretariat of Indonesia \u2014 2027 Holidays", source_url: "https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027", evidence_reviewed: true };
const BOT_TH_2027 = { source_name: "Bank of Thailand \u2014 2027 Bank Holidays", source_url: "https://www.bot.or.th/en/financial-institutions-holiday.html", evidence_reviewed: true };

export const HOLIDAY_RULES: Record<string, HolidayRule[]> = {
  IN: [
    { ...fixed(1, 26, "Republic Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_REPUBLIC_DAY" },
    { ...fixed(8, 15, "Independence Day", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_INDEPENDENCE_DAY" },
    { ...fixed(10, 2, "Gandhi Jayanti", "public", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_GANDHI_JAYANTI" },
    { ...dated({ 2026: "2026-11-06", 2027: "2027-10-27" }, "Dhanteras", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_DHANTERAS", advice: { traveler: "High evening market density. Major cities will experience significant traffic congestion near jewelry and utensil markets.", study: "Standard administrative operations.", corporate: "Standard working day; expect localized traffic-related delays." } },
    { ...dated({ 2026: "2026-11-08", 2027: "2027-10-29", 2028: "2028-10-17" }, "Diwali (Lakshmi Pujan)", "public", "confirmed", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_DIWALI_LAKSHMI_PUJA", advice: { traveler: "Maximum national impact. Total commercial shutdown. Expect extreme travel demand.", study: "All universities closed for break; administration offline for 3-5 days.", corporate: "Complete national commercial shutdown. Financial markets closed." } },
    { ...dated({ 2026: "2026-11-09", 2027: "2027-10-30" }, "Govardhan Puja", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_GOVARDHAN", advice: { traveler: "Regional banks and offices in North/West India may be closed. Moderate urban activity.", study: "State university offices in participating regions closed.", corporate: "Restricted holiday; expect reduced capacity in participating state offices." } },
    { ...dated({ 2026: "2026-11-11", 2027: "2027-11-01" }, "Bhai Dooj", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_DIWALI_BHAI_DOOJ", advice: { traveler: "Regional impact. Moderate local travel as families visit siblings.", study: "Standard administrative holiday in participating regions.", corporate: "Restricted holiday; minor impact on central operations." } },
    { ...fixed(10, 20, "Dussehra", "holiday", "high", DOPT_IN, "none", "compulsory"), canonical_event_id: "IN_DUSSEHRA" },
    { ...dated({ 2026: "2026-08-27" }, "Ganesh Chaturthi", "holiday", "confirmed", "high", DOPT_IN, "none", "restricted"), canonical_event_id: "IN_GANESH_CHATURTHI" },
  ],
  US: [
    { ...fixed(1, 1, "New Year's Day", "public", "high", OPM_US, "us_federal", "compulsory") },
    nthWeekday(1, 1, 3, "Birthday of Martin Luther King, Jr.", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(2, 1, 3, "Washington's Birthday", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(5, 1, -1, "Memorial Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(6, 19, "Juneteenth National Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    fixed(7, 4, "Independence Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    nthWeekday(9, 1, 1, "Labor Day", "public", "high", OPM_US, "none", "compulsory"),
    nthWeekday(10, 1, 2, "Columbus Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(11, 11, "Veterans Day", "public", "high", OPM_US, "us_federal", "compulsory"),
    nthWeekday(11, 4, 4, "Thanksgiving Day", "public", "high", OPM_US, "none", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", OPM_US, "us_federal", "compulsory"),
  ],
  SG: [
    fixed(1, 1, "New Year's Day", "public", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-02-17" }, "Chinese New Year (Day 1)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-02-18" }, "Chinese New Year (Day 2)", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-04-03" }, "Good Friday", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    fixed(5, 1, "Labour Day", "public", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-05-27" }, "Hari Raya Haji", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    dated({ 2026: "2026-06-17" }, "Hari Raya Puasa", "public", "confirmed", "high", MOM_SG, "none", "compulsory"),
    fixed(8, 9, "National Day", "public", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    dated({ 2026: "2026-11-08" }, "Deepavali", "public", "confirmed", "high", MOM_SG, "if_sunday_then_monday", "compulsory"),
    fixed(12, 25, "Christmas Day", "public", "high", MOM_SG, "none", "compulsory"),
  ],
  ES: [
    fixed(1, 1, "Año Nuevo", "public", "high", BOE_ES, "none", "compulsory"),
    fixed(1, 6, "Epifanía del Señor", "public", "high", BOE_ES, "none", "compulsory"),
    dated({ 2027: "2027-03-26" }, "Viernes Santo", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    fixed(5, 1, "Fiesta del Trabajo", "public", "high", BOE_ES, "none", "compulsory"),
    fixed(8, 15, "Asunción de la Virgen", "public", "high", BOE_ES, "none", "compulsory"),
    fixed(10, 12, "Fiesta Nacional de España", "public", "high", BOE_ES, "none", "compulsory"),
    fixed(11, 1, "Todos los Santos", "public", "high", BOE_ES, "none", "compulsory"),
    fixed(12, 6, "Día de la Constitución Española", "public", "high", BOE_ES, "none", "compulsory"),
    fixed(12, 8, "Inmaculada Concepción", "public", "high", BOE_ES, "none", "compulsory"),
    fixed(12, 25, "Natividad del Señor", "public", "high", BOE_ES, "none", "compulsory"),
    // 2027 specific national instances from BOE Resolution 8 Oct 2026
    dated({ 2027: "2027-01-01" }, "Año Nuevo", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    dated({ 2027: "2027-01-06" }, "Epifanía del Señor", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    dated({ 2027: "2027-05-01" }, "Fiesta del Trabajo", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    dated({ 2027: "2027-08-15" }, "Asunción de la Virgen", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    dated({ 2027: "2027-10-12" }, "Fiesta Nacional de España", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    dated({ 2027: "2027-11-01" }, "Todos los Santos", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    dated({ 2027: "2027-12-06" }, "Día de la Constitución Española", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    dated({ 2027: "2027-12-08" }, "Inmaculada Concepción", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
    dated({ 2027: "2027-12-25" }, "Natividad del Señor", "public", "confirmed", "high", BOE_ES_2027, "none", "compulsory"),
  ],
  CH: [
    fixed(8, 1, "Swiss National Day", "public", "high", CH_FED, "none", "compulsory"),
  ],
  BR: [
    fixed(1, 1, "Confraternização Universal", "public", "high", MGI_BR, "none", "compulsory"),
    fixed(4, 21, "Tiradentes", "public", "high", MGI_BR, "none", "compulsory"),
    fixed(5, 1, "Dia do Trabalho", "public", "high", MGI_BR, "none", "compulsory"),
    fixed(9, 7, "Independência do Brasil", "public", "high", MGI_BR, "none", "compulsory"),
    fixed(10, 12, "Nossa Senhora Aparecida", "public", "high", MGI_BR, "none", "compulsory"),
    fixed(11, 2, "Finados", "public", "high", MGI_BR, "none", "compulsory"),
    fixed(11, 15, "Proclamação da República", "public", "high", MGI_BR, "none", "compulsory"),
    fixed(11, 20, "Dia Nacional de Zumbi e da Consciência Negra", "public", "high", MGI_BR, "none", "compulsory"),
    fixed(12, 25, "Natal", "public", "high", MGI_BR, "none", "compulsory"),
    // Ponto Facultativo (Optional) 2026 instances
    dated({ 2026: "2026-02-16" }, "Carnaval (Ponto Facultativo)", "holiday", "confirmed", "high", MGI_BR_2026, "none", "optional"),
    dated({ 2026: "2026-02-17" }, "Carnaval (Ponto Facultativo)", "holiday", "confirmed", "high", MGI_BR_2026, "none", "optional"),
    dated({ 2026: "2026-02-18" }, "Quarta-feira de Cinzas (facultativo até 14h)", "holiday", "confirmed", "high", MGI_BR_2026, "none", "optional"),
    dated({ 2026: "2026-06-04" }, "Corpus Christi (Ponto Facultativo)", "holiday", "confirmed", "high", MGI_BR_2026, "none", "optional"),
    dated({ 2026: "2026-12-24" }, "Véspera de Natal (facultativo após 14h)", "holiday", "confirmed", "high", MGI_BR_2026, "none", "optional"),
    dated({ 2026: "2026-12-31" }, "Véspera de Ano Novo (facultativo após 14h)", "holiday", "confirmed", "high", MGI_BR_2026, "none", "optional"),
  ],
  MX: [
    fixed(1, 1, "Año Nuevo", "public", "high", DOF_MX, "none", "compulsory"),
    nthWeekday(2, 1, 1, "Aniversario de la Constitución", "public", "high", DOF_MX, "none", "compulsory"),
    nthWeekday(3, 1, 3, "Natalicio de Benito Juárez", "public", "high", DOF_MX, "none", "compulsory"),
    fixed(5, 1, "Día del Trabajo", "public", "high", DOF_MX, "none", "compulsory"),
    fixed(9, 16, "Día de la Independencia", "public", "high", DOF_MX, "none", "compulsory"),
    nthWeekday(11, 1, 3, "Aniversario de la Revolución", "public", "high", DOF_MX, "none", "compulsory"),
    fixed(12, 25, "Navidad", "public", "high", DOF_MX, "none", "compulsory"),
  ],
  ID: [
    fixed(8, 17, "Independence Day", "public", "unverified"),
    // 2027 baseline from Joint Decree No. 3 of 2026
    dated({ 2027: "2027-01-01" }, "Tahun Baru 2027 Masehi", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-01-29" }, "Tahun Baru Imlek 2578 Kongzili", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-02-07" }, "Isra Mikraj Nabi Muhammad SAW", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-03-09" }, "Hari Suci Nyepi Tahun Baru Saka 1949", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-03-25" }, "Wafat Yesus Kristus", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-03-28" }, "Hari Paskah", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-05-01" }, "Hari Buruh Internasional", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-05-06" }, "Kenaikan Yesus Kristus", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-05-20" }, "Hari Raya Waisak 2571 BE", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-06-01" }, "Hari Lahir Pancasila", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-08-17" }, "Hari Kemerdekaan Republik Indonesia", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-12-25" }, "Hari Raya Natal", "public", "confirmed", "high", SETNEG_ID_2027, "none", "compulsory"),
    // Religious dates subject to determination
    dated({ 2027: "2027-03-10" }, "Hari Raya Idul Fitri 1448 Hijriah", "public", "provisional", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-03-11" }, "Hari Raya Idul Fitri 1448 Hijriah", "public", "provisional", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-06-16" }, "Hari Raya Idul Adha 1448 Hijriah", "public", "provisional", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-07-07" }, "Tahun Baru Islam 1449 Hijriah", "public", "provisional", "high", SETNEG_ID_2027, "none", "compulsory"),
    dated({ 2027: "2027-09-15" }, "Maulid Nabi Muhammad SAW", "public", "provisional", "high", SETNEG_ID_2027, "none", "compulsory"),
    // Collective Leave
    dated({ 2027: "2027-01-28" }, "Cuti Bersama Tahun Baru Imlek 2578 Kongzili", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-03-08" }, "Cuti Bersama Hari Suci Nyepi Tahun Baru Saka 1949", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-03-12" }, "Cuti Bersama Hari Raya Idul Fitri 1448 Hijriah", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-03-15" }, "Cuti Bersama Hari Raya Idul Fitri 1448 Hijriah", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-03-16" }, "Cuti Bersama Hari Raya Idul Fitri 1448 Hijriah", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-03-17" }, "Cuti Bersama Hari Raya Idul Fitri 1448 Hijriah", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-03-18" }, "Cuti Bersama Hari Raya Idul Fitri 1448 Hijriah", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-05-07" }, "Cuti Bersama Kenaikan Yesus Kristus", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-05-21" }, "Cuti Bersama Hari Raya Waisak 2571 BE", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-06-17" }, "Cuti Bersama Hari Raya Idul Adha 1448 Hijriah", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
    dated({ 2027: "2027-12-26" }, "Cuti Bersama Hari Raya Natal", "holiday", "confirmed", "high", SETNEG_ID_2027, "none", "optional"),
  ],
  TH: [
    fixed(12, 5, "National Day", "public", "unverified"),
    dated({ 2027: "2027-01-01" }, "New Year's Day", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-02-22" }, "Substitution for Makha Bucha Day (Saturday 20th February)", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-04-06" }, "Chakri Memorial Day", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-04-13" }, "Songkran Festival", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-04-14" }, "Songkran Festival", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-04-15" }, "Songkran Festival", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-05-03" }, "Substitution for National Labour Day (Saturday 1st May)", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-05-04" }, "Coronation Day", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-05-20" }, "Visakha Bucha Day", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-06-03" }, "H.M. Queen Suthida Bajrasudhabimalalakshana's Birthday", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-07-19" }, "Substitution for Asanha Bucha Day (Sunday 18th July)", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-07-28" }, "H.M. King Maha Vajiralongkorn Phra Vajiraklaochaoyuhua's Birthday", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-08-12" }, "H.M. Queen Sirikit The Queen Mother's Birthday / Mother's Day", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-10-13" }, "H.M. King Bhumibol Adulyadej The Great Memorial Day", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-10-25" }, "Substitution for Chulalongkorn Day (Saturday 23rd October)", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-12-06" }, "Substitution for H.M. King Bhumibol Adulyadej The Great's Birthday/ National Day / Father's Day (Sunday 5th December)", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-12-10" }, "Constitution Day", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
    dated({ 2027: "2027-12-31" }, "New Year's Eve", "public", "confirmed", "high", BOT_TH_2027, "none", "compulsory"),
  ],
};
