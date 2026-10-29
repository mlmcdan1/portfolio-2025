"use client";

import { useEffect, useRef, useState } from "react";
import { loadRecording, recordingError, type VoiceMessage } from "@/lib/firebase/recordings";
import { trackContactEvent } from "@/lib/firebase/analytics";
import styles from "./contact.module.css";

export default function RecordingAudio({ message, analytics = false, allowDownload = false, onListened }: { message: VoiceMessage; analytics?: boolean; allowDownload?: boolean; onListened?: () => void }) {
  const [source, setSource] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const url = useRef("");
  const player = useRef<HTMLAudioElement>(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; if (url.current) URL.revokeObjectURL(url.current); };
  }, []);
  useEffect(() => {
    if (source) void player.current?.play().catch(() => undefined);
  }, [source]);
  async function load() {
    setLoading(true); setError("");
    try {
      const blob = await loadRecording(message);
      if (!mounted.current) return;
      url.current = URL.createObjectURL(blob);
      setSource(url.current);
    } catch (reason) { if (mounted.current) setError(recordingError(reason)); }
    finally { if (mounted.current) setLoading(false); }
  }
  const extension = message.contentType?.split(";")[0] === "audio/mp4" ? "m4a" : message.contentType?.split(";")[0] === "audio/ogg" ? "ogg" : "webm";
  return <div className={styles.recordingAudio}>
    {source ? <>
      <audio ref={player} controls preload="metadata" src={source} aria-label={`Voice message from ${message.displayName}`} onPlay={() => { if (analytics) void trackContactEvent("voice_playback_started"); }} onEnded={onListened} onError={() => setError("This browser couldn’t play the recording. Try another browser or download the audio to listen locally.")} />
      {allowDownload && <a className={styles.audioDownload} href={source} download={`voice-message-${message.id}.${extension}`}>Download audio ↗</a>}
    </> : <button type="button" className={styles.secondaryButton} onClick={load} disabled={loading}>{loading ? "Loading audio…" : "Listen to message"}</button>}
    {error && <p role="alert">{error}</p>}
  </div>;
}
