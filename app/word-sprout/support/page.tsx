import type { Metadata } from "next";
import Link from "next/link";
import WordSproutDocument from "../WordSproutDocument";

export const metadata: Metadata = {
  title: "Word Sprout | Support",
  description: "Contact Matthew McDaniel for Word Sprout account help, technical support, privacy requests, and account deletion.",
};

export default function WordSproutSupportPage() {
  return (
    <WordSproutDocument title="Word Sprout support">
      <section aria-labelledby="help">
        <h2 id="help">Contact support</h2>
        <p>Parents and guardians can contact Matthew McDaniel for help with Word Sprout at <a href="mailto:matthew.mcdanieliv@gmail.com?subject=Word%20Sprout%20Support">matthew.mcdanieliv@gmail.com</a>.</p>
        <p>For a technical problem, describe what happened and include your device model, operating system, and app version if available. Please remove child names and other personal information from any screenshots.</p>
        <p>Never send your password. Children should ask a parent or guardian to contact us.</p>
      </section>
      <section aria-labelledby="account">
        <h2 id="account">Account and sign-in help</h2>
        <p>Contact us from the parent email address associated with your account. If you no longer have access to that email address, explain this in your request. We may need to verify account ownership before changing or disclosing account information.</p>
      </section>
      <section aria-labelledby="privacy">
        <h2 id="privacy">Privacy and child profile requests</h2>
        <p>You can ask to review or correct profile information, delete a child profile, or stop further collection or use of information associated with a profile by emailing <a href="mailto:matthew.mcdanieliv@gmail.com?subject=Word%20Sprout%20Privacy%20Request">matthew.mcdanieliv@gmail.com</a>. Removing information needed to save a profile may prevent that profile from continuing to work.</p>
        <p>Read our <Link href="/word-sprout/privacy">Privacy Policy</Link> for details about the information the app handles.</p>
      </section>
      <section aria-labelledby="delete">
        <h2 id="delete">Delete your account and family data</h2>
        <p>You can delete your account from the Parent Portal account menu or request deletion by email without reinstalling or signing into the app. See <Link href="/word-sprout/delete-account">account and data deletion</Link> for instructions and what is deleted.</p>
      </section>
    </WordSproutDocument>
  );
}
