# Firestore-only voice mailbox

The mailbox uses **Cloud Firestore on the no-cost Spark plan** for both metadata and compact audio. Firebase Cloud Storage, a bucket, CORS configuration, and Blaze billing are not needed. Analytics stays connected separately.

## Data layout

| Document | Contents |
| --- | --- |
| `voiceMessages/{id}` | Nickname, owner UID, duration, MIME type, size, consent, timestamps, moderation status |
| `voiceMessages/{id}/voiceAudio/clip` | A native Firestore `Bytes` field named `data` |
| `voiceSubmitters/{uid}` | Submission timestamp and message ID for the per-user cooldown |

All three documents are written in one atomic batch. A submission either succeeds completely or creates nothing. Audio is immutable and is fetched only when someone loads a particular recording. The gallery queries only small metadata documents. Indexing is disabled for the audio bytes field.

## Limits and tradeoffs

- Recordings stop at 60 seconds or earlier when the encoded data approaches the size limit. The recorder requests mono audio at 64 kbps, but actual encoding varies between browsers.
- Both client and rules enforce **700 KiB per recording**, leaving space below Firestore's **1 MiB per-document limit**. Oversized/empty clips and unsupported MIME types are rejected. There is no splitting files across multiple documents to bypass this limit.
- This is a bounded solution for a small personal mailbox, not a general audio-hosting service. Firestore's Spark quotas still apply: currently 1 GiB stored data, 50,000 reads/day, 20,000 writes/day, and 10 GiB outbound/month. A submission uses three document writes. Playback reads one audio document and may require a parent-document rule read. Queries and rule evaluations also consume quotas.
- The project stays on Spark without a billing account. If quotas run out, operations stop instead of automatically switching to paid usage. The interface provides an email fallback.
- Admin review retains rejected/private clips. Remove old recordings from the Firebase console when appropriate; delete both metadata and its audio subdocument (deleting a parent alone does not delete subcollections). There is no automatic retention job.

Official references: [Firestore quotas](https://firebase.google.com/docs/firestore/quotas), [supported Bytes type](https://firebase.google.com/docs/firestore/manage-data/data-types), [index exemptions](https://firebase.google.com/docs/firestore/best-practices).

## Setup and deployment

1. `.env.local` contains the public web configuration for `portfolio-daf7e`; keep it ignored by Git. Set the same `NEXT_PUBLIC_FIREBASE_*` values on the web host before building. Analytics measurement ID: `G-VJC6ESJRX2`. Storage bucket configuration is optional and unused by the mailbox.
2. Anonymous and Google Authentication are enabled. The default Firestore database is in `us-east1`. Authorized sign-in domains include `localhost`, `matthew.mobile`, and `www.matthew.mobile`.
3. Review and deploy only the Firestore rules and indexes:

   ```sh
   firebase deploy --project portfolio-daf7e --config firebase.contact.json --only firestore:rules,firestore:indexes
   ```

   Rules cover only this mailbox. Merge them with existing rules before using this configuration in a project shared with other applications.
4. Set `NEXT_PUBLIC_FIREBASE_VOICE_ENABLED=true` once these rules/indexes are ready, then rebuild/restart the web app. No storage bucket or billing upgrade is required.
5. Visit `/contact/review` and sign in with **matthewiv.codes@gmail.com**. The verified email restriction is enforced by Firestore rules as well as the interface. Keep `lib/firebase/reviewer.ts` and `firebase/firestore.rules` synchronized if the reviewer changes.
6. Firebase App Check can provide additional abuse protection. The current anonymous-user cooldown is not comprehensive protection against a determined attacker creating multiple identities. Quota monitoring is useful even without billing.

## Visitor and moderation flow

The phone is the entry point: Green Call opens the recording modal; Messages opens approved recordings in a listening modal. The phone stays centered, and opening a modal does not change the page layout. The native dialog provides focus trapping, Escape dismissal, and focus return. Background scrolling is locked while it is open, preserving the scrollbar gutter to avoid horizontal movement. Overflowing forms/lists scroll inside the modal; the short entrance animation respects reduced motion.

Start requests microphone access. Visitors record, preview/re-record, optionally enter a nickname, choose whether sharing is permitted, and submit. Closing without sending discards unsent audio and stops the microphone; closing is disabled while a submission is in progress. Submitted messages are private and pending review. Private messages cannot be approved for public sharing. The reviewer listens to a whole message before the interface enables Approve. Rejection or returning a recording to private review blocks future public downloads. Already downloaded audio cannot be recalled. The greeting and beep assets will be added later; capture currently starts after explicit microphone permission.

The Firebase console displays the encoded audio as data and has no built-in audio player. Bookmark `/contact/review`; the public owner link has been removed. Signed-out visitors see a sign-in-required screen, and other signed-in accounts see an access-denied screen. These are client-side interface states, not HTTP response status codes; Firestore rules enforce access to the actual recordings. Sign in with the authorized Google account, choose Pending, and click **Listen to message**. The page reconstructs the original audio file, starts playback when the browser allows it, and shows native audio controls. **Download audio** saves an M4A, WebM, or Ogg file based on the original recording format. Downloading does not publish or approve a recording. If automatic playback is blocked, press Play in the visible audio controls.

The blue Messages button shows the 30 newest approved messages with sharing permission. Audio is downloaded only on demand; metadata pagination is bounded to 30 per query. Admins can process older pending messages by refreshing after reviewing the current batch.

## Analytics

Contact records page views and interaction events automatically, without visible analytics controls. Previously saved opt-outs remain respected; unsupported browsers and blocked analytics can reduce counts. Voice content, nicknames, emails, and document IDs are not included in custom events.

| Event | Meaning |
| --- | --- |
| `page_view` | Contact visit |
| `contact_link_click` | Link action/source/destination |
| `voice_record_opened` | Call/record clicked |
| `voice_recording_started` / `voice_recording_stopped` | Capture started/stopped; stopped includes duration |
| `voice_message_submitted` | Atomic submission completed |
| `voice_gallery_opened` | Messages/listen clicked |
| `voice_playback_started` | Public audio playback began |
| `voice_recording_error` / `voice_submission_error` | Capture/submission failed |

Use Firebase Analytics Realtime and Events to inspect activity. Disable Enhanced Measurement's automatic history/page tracking if tracking only Contact, to avoid duplicate SPA page views. `source`, `action`, `destination`, and `duration_seconds` can be registered as custom report definitions. Advertising features are disabled.

## Verification

```sh
npm run lint
npm run build
DEBUG= firebase emulators:exec --project demo-portfolio-contact --config firebase.contact.json --only firestore "node --test firebase/mailbox.rules.test.mjs"
```

Emulator tests cover metadata/audio privacy, public approval and withdrawal, atomic creation, anonymous identity cooldowns, MIME/size validation, immutable audio, and verified reviewer access. Live checks must not publish test recordings or record ambient microphone audio without consent.
