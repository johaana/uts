import { readFileSync } from 'fs';
import {
  initializeTestEnvironment, assertFails, assertSucceeds, RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query, where, getDocs } from 'firebase/firestore';

let env: RulesTestEnvironment;

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'utsavs-rules-test',
    firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8089 },
  });
});
afterAll(async () => { await env.cleanup(); });

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'policy_ledger', 'tx_a'), { agencyId: 'AGENCY_A', status: 'issued' });
    await setDoc(doc(db, 'policy_ledger', 'tx_b'), { agencyId: 'AGENCY_B', status: 'issued' });
    await setDoc(doc(db, 'agencies', 'AGENCY_A'), { status: 'active', commissionRate: 0.1 });
    await setDoc(doc(db, 'agencies', 'AGENCY_B'), { status: 'active', commissionRate: 0.1 });
    await setDoc(doc(db, 'users', 'uA'), { role: 'agency_staff', agencyId: 'AGENCY_A', status: 'active' });
    await setDoc(doc(db, 'intelligence_records', 'pub'), { status: 'published' });
    await setDoc(doc(db, 'intelligence_records', 'draft'), { status: 'draft' });
    
    await setDoc(doc(db, 'agencyWidgets', 'aw_a'), { agencyId: 'AGENCY_A', keyPrefix: 'aaaaaaaaaaaaaaaa', status: 'active' });
    await setDoc(doc(db, 'support_requests', 'sr_a'), { agencyId: 'AGENCY_A', status: 'open' });
    await setDoc(doc(db, 'support_requests', 'sr_b'), { agencyId: 'AGENCY_B', status: 'open' });
  });
});

const staffA = () => env.authenticatedContext('uA', { role: 'agency_staff', agencyId: 'AGENCY_A' }).firestore();
const admin  = () => env.authenticatedContext('uAdmin', { role: 'admin' }).firestore();
const anon   = () => env.unauthenticatedContext().firestore();

describe('Isolation', () => {
  test('A: own ledger row readable', () => assertSucceeds(getDoc(doc(staffA(), 'policy_ledger', 'tx_a'))));
  test('A: own agency readable',     () => assertSucceeds(getDoc(doc(staffA(), 'agencies', 'AGENCY_A'))));
  test('A: other agency ledger row denied', () => assertFails(getDoc(doc(staffA(), 'policy_ledger', 'tx_b'))));
  test('B: query scoped to own agency allowed', () => assertSucceeds(getDocs(query(collection(staffA(), 'policy_ledger'), where('agencyId', '==', 'AGENCY_A')))));
});

describe('Security & Admin', () => {
  test('C: client write to ledger denied', () => assertFails(setDoc(doc(staffA(), 'policy_ledger', 'x'), { agencyId: 'AGENCY_A' })));
  test('admin reads any ledger row', () => assertSucceeds(getDoc(doc(admin(), 'policy_ledger', 'tx_b'))));
  test('published intelligence public', () => assertSucceeds(getDoc(doc(anon(), 'intelligence_records', 'pub'))));
  test('draft hidden from anon and staff', async () => {
    await assertFails(getDoc(doc(anon(), 'intelligence_records', 'draft')));
    await assertFails(getDoc(doc(staffA(), 'intelligence_records', 'draft')));
  });
  test('agencyWidgets: denied for staff, allowed for admin', async () => {
    await assertFails(getDoc(doc(staffA(), 'agencyWidgets', 'aw_a')));
    await assertSucceeds(getDoc(admin().doc('agencyWidgets/aw_a').get()));
  });
});

describe('support_requests', () => {
  test('agency reads own request', () => assertSucceeds(getDoc(doc(staffA(), 'support_requests', 'sr_a'))));
  test('agency denied other agency request', () => assertFails(getDoc(doc(staffA(), 'support_requests', 'sr_b'))));
  test('admin reads any request', () => assertSucceeds(getDoc(doc(admin(), 'support_requests', 'sr_b'))));
});
