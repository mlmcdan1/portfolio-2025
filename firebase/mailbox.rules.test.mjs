import { readFileSync } from 'node:fs';
import { test, before, after, beforeEach } from 'node:test';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { Bytes, doc, getDoc, setDoc, updateDoc, serverTimestamp, writeBatch, collection, query, where, limit, getDocs, Timestamp } from 'firebase/firestore';

let environment;
const id = 'abcdefghijklmnopqrst';
const secondId = '12345678901234567890';
const bytes = Bytes.fromUint8Array(new Uint8Array([1, 2, 3]));
const data = (overrides = {}) => ({
  ownerId: 'visitor', displayName: 'Guest', durationSeconds: 10,
  audioSize: 3, contentType: 'audio/webm;codecs=opus',
  publicConsent: true, status: 'pending', createdAt: Timestamp.now(), reviewedAt: null, ...overrides,
});
const context = (uid = 'visitor') => environment.authenticatedContext(uid, {
  email_verified: true, email: uid === 'reviewer' ? 'matthewiv.codes@gmail.com' : `${uid}@example.test`,
});
async function seed(overrides = {}) {
  await environment.withSecurityRulesDisabled(async (ctx) => {
    await setDoc(doc(ctx.firestore(), 'voiceMessages', id), data(overrides));
    await setDoc(doc(ctx.firestore(), 'voiceMessages', id, 'voiceAudio', 'clip'), { data: bytes });
  });
}
function submission(db, recordingId = id, overrides = {}, audio = bytes, includeAudio = true) {
  const batch = writeBatch(db);
  batch.set(doc(db, 'voiceSubmitters', 'visitor'), { lastSubmitted: serverTimestamp(), recordingId });
  batch.set(doc(db, 'voiceMessages', recordingId), data({ createdAt: serverTimestamp(), ...overrides }));
  if (includeAudio) batch.set(doc(db, 'voiceMessages', recordingId, 'voiceAudio', 'clip'), { data: audio });
  return batch.commit();
}

before(async () => {
  environment = await initializeTestEnvironment({ projectId: 'demo-portfolio-contact',
    firestore: { rules: readFileSync('firebase/firestore.rules', 'utf8'), host: '127.0.0.1', port: 18080 },
  });
});
beforeEach(async () => { await environment.clearFirestore(); });
after(async () => { await environment?.cleanup(); });

test('metadata stays private until approved with sharing permission', async () => {
  await seed();
  const publicDb = environment.unauthenticatedContext().firestore();
  await assertFails(getDoc(doc(publicDb, 'voiceMessages', id)));
  await assertFails(getDoc(doc(context('stranger').firestore(), 'voiceMessages', id)));
  await assertSucceeds(getDoc(doc(context().firestore(), 'voiceMessages', id)));
  await seed({ status: 'approved' });
  await assertSucceeds(getDoc(doc(publicDb, 'voiceMessages', id)));
  await assertFails(getDocs(query(collection(publicDb, 'voiceMessages'), limit(30))));
  await assertSucceeds(getDocs(query(collection(publicDb, 'voiceMessages'), where('status', '==', 'approved'), where('publicConsent', '==', true), limit(30))));
});

test('audio follows moderation status; rejected and private messages cannot be downloaded publicly', async () => {
  await seed();
  const publicDb = environment.unauthenticatedContext().firestore();
  const audio = doc(publicDb, 'voiceMessages', id, 'voiceAudio', 'clip');
  await assertFails(getDoc(audio));
  await assertFails(getDoc(doc(context('stranger').firestore(), 'voiceMessages', id, 'voiceAudio', 'clip')));
  await assertSucceeds(getDoc(doc(context().firestore(), 'voiceMessages', id, 'voiceAudio', 'clip')));
  await assertSucceeds(getDoc(doc(context('reviewer').firestore(), 'voiceMessages', id, 'voiceAudio', 'clip')));
  await seed({ status: 'approved' });
  await assertSucceeds(getDoc(audio));
  await seed({ status: 'rejected' });
  await assertFails(getDoc(audio));
  await seed({ status: 'approved', publicConsent: false });
  await assertFails(getDoc(audio));
});

test('anonymous submission creates metadata, audio and cooldown together', async () => {
  const db = environment.authenticatedContext('visitor').firestore();
  await assertSucceeds(submission(db));
  const clip = await assertSucceeds(getDoc(doc(db, 'voiceMessages', id, 'voiceAudio', 'clip')));
  if (!clip.data().data.isEqual(bytes)) throw new Error('Audio bytes did not round trip.');
  await assertFails(submission(db, secondId));
});

test('orphan audio, missing audio, invalid types and size mismatches are rejected', async () => {
  const db = context().firestore();
  await assertFails(submission(db, id, {}, bytes, false));
  await assertFails(setDoc(doc(db, 'voiceMessages', id, 'voiceAudio', 'clip'), { data: bytes }));
  await assertFails(submission(db, id, { contentType: 'text/html' }));
  await assertFails(submission(db, id, { audioSize: 10 }));
  await assertFails(submission(db, id, {}, 'not-bytes'));
  await assertFails(submission(db, id, { durationSeconds: 61 }));
});

test('audio has a server-enforced 700 KiB cap and cannot be overwritten', async () => {
  const db = context().firestore();
  const tooLarge = Bytes.fromUint8Array(new Uint8Array(700 * 1024 + 1));
  await assertFails(submission(db, id, { audioSize: 700 * 1024 + 1 }, tooLarge));
  await assertSucceeds(submission(db));
  await assertFails(setDoc(doc(db, 'voiceMessages', id, 'voiceAudio', 'clip'), { data: bytes }));
  await assertFails(updateDoc(doc(db, 'voiceMessages', id), { displayName: 'Changed' }));
  await assertFails(getDocs(collection(db, 'voiceMessages', id, 'voiceAudio')));
});

test('only the verified reviewer may approve; permission to publish cannot be overridden', async () => {
  await seed();
  await assertFails(updateDoc(doc(context().firestore(), 'voiceMessages', id), { status: 'approved', reviewedAt: serverTimestamp() }));
  const db = context('reviewer').firestore();
  await assertSucceeds(updateDoc(doc(db, 'voiceMessages', id), { status: 'approved', reviewedAt: serverTimestamp() }));
  await assertSucceeds(updateDoc(doc(db, 'voiceMessages', id), { status: 'pending', reviewedAt: serverTimestamp() }));
  await seed({ publicConsent: false });
  await assertFails(updateDoc(doc(db, 'voiceMessages', id), { status: 'approved', reviewedAt: serverTimestamp() }));
  await assertFails(updateDoc(doc(db, 'voiceMessages', id), { status: 'approved', publicConsent: true, reviewedAt: serverTimestamp() }));
  const unverified = environment.authenticatedContext('reviewer', { email: 'matthewiv.codes@gmail.com', email_verified: false }).firestore();
  await assertFails(getDoc(doc(unverified, 'voiceMessages', id, 'voiceAudio', 'clip')));
});
