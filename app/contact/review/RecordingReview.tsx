"use client";

import { useEffect, useState } from "react";
import type { User } from "firebase/auth";
import Link from "next/link";
import { getFirebaseServices } from "@/lib/firebase/client";
import { REVIEWER_EMAIL } from "@/lib/firebase/reviewer";
import { listRecordings, recordingError, reviewRecording, type VoiceMessage } from "@/lib/firebase/recordings";
import RecordingAudio from "../RecordingAudio";
import styles from "../contact.module.css";

export default function RecordingReview() {
  const [user, setUser] = useState<User | null>(null);
  const [admin, setAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<"pending" | "approved" | "rejected">("pending");
  const [messages, setMessages] = useState<VoiceMessage[]>([]);
  const [listened, setListened] = useState<Record<string, boolean>>({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [loading, setLoading] = useState(false);
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancel = false;
    let unsubscribe = () => {};
    Promise.all([getFirebaseServices(), import("firebase/auth")]).then(([{ auth }, a]) => {
      if (cancel) return;
      unsubscribe = a.onAuthStateChanged(auth, (current) => {
        setChecking(true); setAdmin(false); setMessages([]);
        setUser(current && !current.isAnonymous ? current : null);
        if (!cancel) {
          setAdmin(Boolean(current?.emailVerified && current.email?.toLowerCase() === REVIEWER_EMAIL));
          setChecking(false);
        }
      });
    }).catch((reason) => { if (!cancel) { setError(recordingError(reason)); setChecking(false); } });
    return () => { cancel = true; unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!admin) return;
    let cancel = false;
    setLoading(true); setError("");
    listRecordings(tab).then((items) => { if (!cancel) setMessages(items); })
      .catch((reason) => { if (!cancel) setError(recordingError(reason)); })
      .finally(() => { if (!cancel) setLoading(false); });
    return () => { cancel = true; };
  }, [admin, tab, reload]);

  async function login() {
    setError(""); setBusy("login");
    try {
      const [{ auth }, a] = await Promise.all([getFirebaseServices(), import("firebase/auth")]);
      const provider = new a.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await a.signInWithPopup(auth, provider);
    } catch (reason) { setError(recordingError(reason)); }
    finally { setBusy(""); }
  }

  async function logout() {
    setError("");
    try {
      const [{ auth }, a] = await Promise.all([getFirebaseServices(), import("firebase/auth")]);
      await a.signOut(auth);
    } catch (reason) { setError(recordingError(reason)); }
  }

  async function review(message: VoiceMessage, status: "pending" | "approved" | "rejected") {
    setBusy(message.id); setError("");
    try { await reviewRecording(message, status); setMessages((items) => items.filter((item) => item.id !== message.id)); }
    catch (reason) { setError(recordingError(reason)); }
    finally { setBusy(""); }
  }

  if (checking) return <section className={styles.accessGate} aria-busy="true"><span className={styles.accessIcon} aria-hidden="true">⌑</span><p role="status">Checking your sign-in…</p></section>;

  if (!admin) return <section className={styles.accessGate} aria-labelledby="access-heading">
    <span className={styles.accessIcon} aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><rect x="7" y="14" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.7" /><path d="M11 14V9a5 5 0 0 1 10 0v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><circle cx="16" cy="21" r="2" fill="currentColor" /></svg></span>
    <p className={styles.accessCode}>{user ? "403 / Restricted access" : "401 / Authentication required"}</p>
    <h1 id="access-heading">{user ? "You don’t have access." : "Sign-in required."}</h1>
    <p>{user ? "This account doesn’t have permission to open this page. Try another account, or return to the portfolio." : "This page is reserved for the mailbox owner. Sign in with an authorized Google account to continue."}</p>
    {user && <span className={styles.accessAccount}>{user.email}</span>}
    <div className={styles.accessActions}>
      <button type="button" className={styles.primaryButton} onClick={login} disabled={busy === "login"}>{busy === "login" ? "Opening sign-in…" : user ? "Use another account" : "Sign in with Google"}</button>
      <Link className={styles.secondaryButton} href="/contact">Back to Contact ↗</Link>
    </div>
    {user && <button type="button" className={styles.accessSignOut} onClick={logout}>Sign out</button>}
    {error && <p role="alert" className={styles.formError}>{error}</p>}
  </section>;

  return <section className={styles.reviewPage}>
    <p className={styles.eyebrow}>Private / Voice mailbox</p><h1>Listen. Review. Share.</h1><p>This is your audio inbox. Firestore stores the recording as data; listen to it here, or download the original audio file. Only approved messages with sharing permission appear publicly.</p>
      <div className={styles.reviewIdentity}><span>{user?.email}</span><button type="button" className={styles.secondaryButton} onClick={logout}>Sign out</button></div>
        <div className={styles.reviewTabs} role="group" aria-label="Filter recordings">{(["pending", "approved", "rejected"] as const).map((status) => <button type="button" key={status} aria-pressed={tab === status} onClick={() => setTab(status)}>{status}</button>)}<button type="button" onClick={() => setReload((current) => current + 1)}>Refresh</button></div>
        {loading ? <p role="status">Loading recordings…</p> : <ul className={styles.voiceList}>{messages.length === 0 && <li>No {tab} messages.</li>}{messages.map((message) => <li key={message.id}>
          <strong>{message.displayName}</strong><span>{Math.ceil(message.durationSeconds)}s · {message.publicConsent ? "Permission to share" : "Private — do not publish"}</span>
          <RecordingAudio message={message} allowDownload onListened={() => setListened((current) => ({ ...current, [message.id]: true }))} />
          <div className={styles.reviewActions}>
            {tab !== "approved" && <button type="button" className={styles.primaryButton} disabled={Boolean(busy) || !message.publicConsent || !listened[message.id]} onClick={() => review(message, "approved")}>Approve for gallery</button>}
            {tab !== "rejected" && <button type="button" className={styles.secondaryButton} disabled={Boolean(busy)} onClick={() => review(message, "rejected")}>Reject</button>}
            {tab !== "pending" && <button type="button" className={styles.secondaryButton} disabled={Boolean(busy)} onClick={() => review(message, "pending")}>Return to private review</button>}
          </div>
          {tab !== "approved" && message.publicConsent && !listened[message.id] && <small>Listen to the full message before approving.</small>}
        </li>)}</ul>}
    {error && <p role="alert" className={styles.formError}>{error}</p>}
  </section>;
}
