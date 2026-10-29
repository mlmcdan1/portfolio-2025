import { getFirebaseServices, voiceMailboxEnabled } from "./client";

export const MAX_RECORDING_SECONDS = 60;
// Keep the audio document comfortably below Firestore's 1 MiB document limit.
export const MAX_RECORDING_BYTES = 700 * 1024;
export type VoiceMessage = {
  id: string;
  ownerId: string;
  displayName: string;
  audioSize: number;
  contentType: string;
  durationSeconds: number;
  publicConsent: boolean;
  status: "pending" | "approved" | "rejected";
};

export async function submitRecording(blob: Blob, durationSeconds: number, displayName: string, publicConsent: boolean) {
  if (!voiceMailboxEnabled) throw new Error("Message sending is being prepared. Please email Matthew for now.");
  if (!blob.size || blob.size > MAX_RECORDING_BYTES) throw new Error("Please record a shorter message (up to 60 seconds). Please don’t submit an empty recording.");
  if (!Number.isFinite(durationSeconds) || durationSeconds <= 0 || durationSeconds > MAX_RECORDING_SECONDS) throw new Error("Please record a message of up to 60 seconds.");
  if (!/^audio\/(webm|mp4|ogg)(;.*)?$/.test(blob.type)) throw new Error("This audio format isn’t supported. Please record again in a current browser.");
  const [{ auth, db }, authApi, firestore] = await Promise.all([
    getFirebaseServices(), import("firebase/auth"), import("firebase/firestore"),
  ]);
  await auth.authStateReady();
  const user = auth.currentUser ?? (await authApi.signInAnonymously(auth)).user;
  const message = firestore.doc(firestore.collection(db, "voiceMessages"));
  const quota = firestore.doc(db, "voiceSubmitters", user.uid);
  const audio = firestore.Bytes.fromUint8Array(new Uint8Array(await blob.arrayBuffer()));
  const batch = firestore.writeBatch(db);
  batch.set(quota, { lastSubmitted: firestore.serverTimestamp(), recordingId: message.id });
  batch.set(message, {
    ownerId: user.uid, displayName: displayName.trim().slice(0, 40) || "Guest",
    audioSize: blob.size, contentType: blob.type, durationSeconds, publicConsent, status: "pending",
    createdAt: firestore.serverTimestamp(), reviewedAt: null,
  });
  // Separate documents keep list queries small. All three writes commit together.
  batch.set(firestore.doc(message, "voiceAudio", "clip"), { data: audio });
  await batch.commit();
}

export async function listRecordings(status: VoiceMessage["status"]) {
  if (!voiceMailboxEnabled) return [];
  const [{ db }, f] = await Promise.all([getFirebaseServices(), import("firebase/firestore")]);
  const filters = [f.where("status", "==", status)];
  if (status === "approved") filters.push(f.where("publicConsent", "==", true));
  const query = f.query(f.collection(db, "voiceMessages"), ...filters, f.orderBy("createdAt", "desc"), f.limit(30));
  const snapshot = await f.getDocs(query);
  return snapshot.docs.map((document) => ({ ...document.data(), id: document.id } as VoiceMessage));
}

export async function loadRecording(message: VoiceMessage) {
  const [{ db }, f] = await Promise.all([getFirebaseServices(), import("firebase/firestore")]);
  const snapshot = await f.getDocFromServer(f.doc(db, "voiceMessages", message.id, "voiceAudio", "clip"));
  const audio = snapshot.data()?.data;
  if (!(audio instanceof f.Bytes)) throw new Error("This recording couldn’t be loaded. Please try again.");
  const bytes = audio.toUint8Array();
  if (!bytes.length || bytes.length > MAX_RECORDING_BYTES) throw new Error("This recording is not a supported size.");
  return new Blob([new Uint8Array(bytes).buffer], { type: message.contentType });
}

export async function reviewRecording(message: VoiceMessage, status: "approved" | "rejected" | "pending") {
  if (status === "approved" && !message.publicConsent) throw new Error("This visitor chose to keep their message private.");
  const [{ db }, f] = await Promise.all([getFirebaseServices(), import("firebase/firestore")]);
  await f.updateDoc(f.doc(db, "voiceMessages", message.id), { status, reviewedAt: f.serverTimestamp() });
}

export function recordingError(error: unknown) {
  const code = typeof error === "object" && error ? String((error as { code?: string }).code || "") : "";
  if (code.includes("permission-denied")) return "This request couldn’t be completed. If you just sent a message, wait one minute before sending another.";
  if (code.includes("unauthorized") || code.includes("operation-not-allowed")) return "Message access is unavailable right now. Please email Matthew instead.";
  if (code.includes("network") || code.includes("unavailable")) return "The connection was interrupted. Please check your connection and try again.";
  if (code.includes("resource-exhausted")) return "The mailbox has reached its free usage limit. Please email Matthew instead.";
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
