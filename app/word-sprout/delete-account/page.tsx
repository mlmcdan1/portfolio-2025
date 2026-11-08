import type { Metadata } from "next";
import Link from "next/link";
import WordSproutDocument from "../WordSproutDocument";

export const metadata: Metadata = {
  title: "Word Sprout | Delete Your Account and Data",
  description: "Request deletion of your Word Sprout account, child profiles, and progress through Matthew McDaniel, in the app or by email.",
};

export default function WordSproutDeleteAccountPage() {
  return (
    <WordSproutDocument title="Delete your Word Sprout account and data">
      <section aria-labelledby="request">
        <h2 id="request">Request deletion without the app</h2>
        <p>A parent or guardian can request deletion of their Word Sprout account and associated family data by emailing Matthew McDaniel. You do not need to reinstall or sign into Word Sprout.</p>
        <p><a href="mailto:matthew.mcdanieliv@gmail.com?subject=Word%20Sprout%20Account%20Deletion&body=Please%20delete%20my%20Word%20Sprout%20account%20and%20all%20associated%20child%20profiles%20and%20progress.%20I%20am%20the%20parent%20or%20guardian%20account%20holder.">Email an account-deletion request</a></p>
        <p>If the link does not open your email app, send an email to <strong>matthew.mcdanieliv@gmail.com</strong> with the subject <strong>Word Sprout Account Deletion</strong> and ask us to delete your account and associated data.</p>
        <p>Send the request from your parent account email address where possible. If you no longer have access to it, let us know. We may need to verify that you control the account before processing the request. Do not include your password or additional personal information about your children.</p>
        <p>Opening the email link does not submit a request; send the email to request deletion. We will reply about verification, timing, and completion.</p>
      </section>
      <section aria-labelledby="in-app">
        <h2 id="in-app">Delete from within Word Sprout</h2>
        <p>Open <strong>Parent Portal → account menu</strong> and choose the account-deletion option. Follow the confirmation steps in the app.</p>
      </section>
      <section aria-labelledby="removed">
        <h2 id="removed">What account deletion removes</h2>
        <ul>
          <li>Your parent account and login credentials.</li>
          <li>All child profiles associated with the account, including first names and selected characters.</li>
          <li>All associated saved gameplay progress and coins.</li>
        </ul>
        <p><strong>Account deletion cannot be undone.</strong> Uninstalling Word Sprout does not delete data stored with your account.</p>
      </section>
      <section aria-labelledby="profile">
        <h2 id="profile">Delete a child profile or make another privacy request</h2>
        <p>To request deletion of a child profile while keeping your parent account, or to ask to review, correct, or stop further collection of profile information, email <a href="mailto:matthew.mcdanieliv@gmail.com?subject=Word%20Sprout%20Privacy%20Request">matthew.mcdanieliv@gmail.com</a>. Start with your parent account email address; we will explain any verification needed.</p>
        <p>See our <Link href="/word-sprout/privacy">Privacy Policy</Link> for more information.</p>
      </section>
    </WordSproutDocument>
  );
}
