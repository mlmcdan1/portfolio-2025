"use client";

import { useEffect, useRef, useState } from "react";
import { voiceMailboxEnabled } from "@/lib/firebase/client";
import { listRecordings, MAX_RECORDING_BYTES, MAX_RECORDING_SECONDS, recordingError, submitRecording, type VoiceMessage } from "@/lib/firebase/recordings";
import { trackContactEvent } from "@/lib/firebase/analytics";
import RecordingAudio from "./RecordingAudio";
import styles from "./contact.module.css";

export default function VoiceMailbox({ mode, onClose }: { mode: "record" | "listen"; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const localUrl = useRef("");
  const alive = useRef(true);
  const [phase, setPhase] = useState<"idle" | "requesting" | "recording" | "review" | "uploading" | "sent">("idle");
  const [clip, setClip] = useState<Blob | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [duration, setDuration] = useState(0);
  const [name, setName] = useState("");
  const [publicConsent, setPublicConsent] = useState(false);
  const [error, setError] = useState("");
  const [sizeLimited, setSizeLimited] = useState(false);
  const [messages, setMessages] = useState<VoiceMessage[]>([]);
  const [loading, setLoading] = useState(mode === "listen");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    alive.current = true;
    const root = document.documentElement;
    const originalOverflow = root.style.overflow;
    const originalGutter = root.style.scrollbarGutter;
    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      alive.current = false;
      root.style.overflow = originalOverflow;
      root.style.scrollbarGutter = originalGutter;
      if (timer.current) clearInterval(timer.current);
      if (recorder.current?.state === "recording") recorder.current.stop();
      stream.current?.getTracks().forEach((track) => track.stop());
      if (localUrl.current) URL.revokeObjectURL(localUrl.current);
    };
  }, []);

  useEffect(() => {
    if (mode !== "listen") return;
    let cancelled = false;
    setLoading(true); setError("");
    listRecordings("approved").then((items) => { if (!cancelled) setMessages(items); })
      .catch((reason) => { if (!cancelled) setError(recordingError(reason)); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [mode, reload]);

  function stop() {
    if (recorder.current?.state === "recording") recorder.current.stop();
    if (timer.current) clearInterval(timer.current);
    stream.current?.getTracks().forEach((track) => track.stop());
  }

  async function start() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("Recording isn’t supported here. Try a current Safari, Chrome, or Firefox browser over HTTPS, or email Matthew.");
      return;
    }
    setPhase("requesting");
    try {
      const microphone = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1 } });
      if (!alive.current) { microphone.getTracks().forEach((track) => track.stop()); return; }
      stream.current = microphone;
      const mimeType = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"].find((type) => MediaRecorder.isTypeSupported(type));
      if (!mimeType) throw new Error("This browser can’t create a supported audio recording. Please try another browser.");
      const capture = new MediaRecorder(microphone, { mimeType, audioBitsPerSecond: 64000 });
      recorder.current = capture;
      const chunks: Blob[] = [];
      const started = performance.now();
      let bytes = 0;
      capture.ondataavailable = (event) => {
        if (!alive.current) return;
        if (event.data.size) { chunks.push(event.data); bytes += event.data.size; }
        // Reserve room for the encoder's final chunk before Firestore's size cap.
        if (bytes >= MAX_RECORDING_BYTES * 0.8) { setSizeLimited(true); stop(); }
      };
      capture.onerror = () => { if (alive.current) setError("The recording was interrupted. Please try again."); stop(); };
      capture.onstop = () => {
        if (timer.current) clearInterval(timer.current);
        microphone.getTracks().forEach((track) => track.stop());
        if (!alive.current) return;
        const blob = new Blob(chunks, { type: capture.mimeType });
        const length = Math.min((performance.now() - started) / 1000, MAX_RECORDING_SECONDS);
        if (!blob.size || length < 0.3 || blob.size > MAX_RECORDING_BYTES) {
          setError("That recording was empty or too large. Please try again."); setPhase("idle"); return;
        }
        if (localUrl.current) URL.revokeObjectURL(localUrl.current);
        localUrl.current = URL.createObjectURL(blob);
        setClip(blob); setDuration(length); setPhase("review");
        void trackContactEvent("voice_recording_stopped", { duration_seconds: Math.round(length) });
      };
      setSizeLimited(false); setSeconds(0); setPhase("recording"); capture.start(250);
      timer.current = setInterval(() => {
        const elapsed = Math.floor((performance.now() - started) / 1000);
        if (alive.current) setSeconds(Math.min(elapsed, MAX_RECORDING_SECONDS));
        if (elapsed >= MAX_RECORDING_SECONDS) stop();
      }, 200);
      void trackContactEvent("voice_recording_started");
    } catch (reason) {
      stream.current?.getTracks().forEach((track) => track.stop());
      if (alive.current) {
        setPhase("idle");
        setError(reason instanceof DOMException && reason.name === "NotAllowedError" ? "Microphone access wasn’t allowed. You can allow it in your browser’s site settings, then try again." : recordingError(reason));
        void trackContactEvent("voice_recording_error");
      }
    }
  }

  async function send() {
    if (!clip || phase === "uploading") return;
    setPhase("uploading"); setError("");
    try {
      await submitRecording(clip, duration, name, publicConsent);
      if (alive.current) { setPhase("sent"); setClip(null); }
      void trackContactEvent("voice_message_submitted", { duration_seconds: Math.round(duration) });
    } catch (reason) {
      if (alive.current) { setError(recordingError(reason)); setPhase("review"); }
      void trackContactEvent("voice_submission_error");
    }
  }

  return <dialog ref={dialog} id="voice-mailbox" className={styles.mailboxModal} aria-labelledby="voice-mailbox-heading" onClose={onClose} onCancel={(event) => { if (phase === "uploading") event.preventDefault(); }}>
    <div className={styles.modalHeader}><span>Matthew McDaniel <span aria-hidden="true">/</span> {mode === "record" ? "Voicemail" : "Messages"}</span><button type="button" onClick={() => dialog.current?.close()} disabled={phase === "uploading"} aria-label={clip || phase === "recording" ? "Close and discard unsent recording" : "Close voice mailbox"}>×</button></div>
    <h2 id="voice-mailbox-heading">{mode === "listen" ? "Voice messages" : phase === "sent" ? "Message sent." : "Leave a message."}</h2>
    {mode === "listen" ? <>
      <p>Shared with permission, after Matthew’s review.</p>
      {loading ? <p role="status">Loading messages…</p> : error ? <><p role="alert" className={styles.formError}>{error}</p><button type="button" className={styles.secondaryButton} onClick={() => setReload((current) => current + 1)}>Try again</button></> : messages.length ? <ul className={styles.voiceList}>{messages.map((message) => <li key={message.id}><strong>{message.displayName}</strong><span>{Math.ceil(message.durationSeconds)} seconds</span><RecordingAudio message={message} analytics /></li>)}</ul> : <p className={styles.emptyMailbox}>No public messages yet. Yours could be the first.</p>}
    </> : phase === "sent" ? <><p>Thank you! Your message is private while Matthew reviews it.{publicConsent ? " It may appear in the public gallery after approval." : " You chose to keep it private."}</p><button type="button" className={styles.primaryButton} onClick={() => dialog.current?.close()}>Done</button></> : <>
      <p>Up to 60 seconds. Preview before you send.</p>
      {!voiceMailboxEnabled && <p className={styles.formNotice}>Sending is not available yet. You can try recording on your device, or <a href="mailto:matthew.mcdanieliv@gmail.com">email Matthew</a>.</p>}
      <div className={styles.recorderPanel}>
        {phase === "recording" ? <><p className={styles.recordingTime} role="status"><span className={styles.recordingDot} aria-hidden="true" />{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</p><button type="button" className={styles.stopButton} onClick={stop}>Stop recording</button></> : phase === "review" || phase === "uploading" ? <><p>Your message · {Math.ceil(duration)} seconds</p><audio controls src={localUrl.current} aria-label="Preview your voice message" /><button type="button" className={styles.secondaryButton} disabled={phase === "uploading"} onClick={() => { setPhase("idle"); setClip(null); setError(""); if (localUrl.current) URL.revokeObjectURL(localUrl.current); localUrl.current = ""; }}>Record again</button></> : <><span className={styles.recordingTime} aria-hidden="true">00:00</span><button id="start-voice-recording" type="button" className={styles.primaryButton} disabled={phase === "requesting"} onClick={start}>{phase === "requesting" ? "Waiting for microphone…" : "Start recording"}</button><small>Your microphone stays off until you start.</small></>}
      </div>
      {sizeLimited && phase === "review" && <p className={styles.formNotice}>Recording stopped early to keep the message compact. You can listen back and send it below.</p>}
      {(phase === "review" || phase === "uploading") && <div className={styles.recordingForm}>
        <label htmlFor="voice-name">First name or nickname (optional)</label><input id="voice-name" value={name} maxLength={40} disabled={phase === "uploading"} onChange={(event) => setName(event.target.value)} placeholder="Guest" autoComplete="off" />
        <label className={styles.shareConsent}><input type="checkbox" checked={publicConsent} disabled={phase === "uploading"} onChange={(event) => setPublicConsent(event.target.checked)} /><span>Matthew may publish this recording and nickname in the public message gallery after review.</span></label>
        <p className={styles.privateNote}>Leave this unchecked to keep your message private. Avoid sharing personal or sensitive information in a public message.</p>
        <button type="button" className={styles.primaryButton} disabled={phase === "uploading" || !voiceMailboxEnabled} onClick={send}>{phase === "uploading" ? "Sending your message…" : "Send to Matthew ↗"}</button>
      </div>}
      {error && <p role="alert" className={styles.formError}>{error}</p>}
      {(clip || phase === "recording") && <p className={styles.privateNote}>Closing without sending discards this recording.</p>}
    </>}
  </dialog>;
}
