import type { Metadata } from "next";
import Link from "next/link";
import WordSproutLegalLinks from "../WordSproutLegalLinks";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy for Word Sprout",
  description: "How Word Sprout handles parent accounts, child profiles, gameplay progress, and data deletion. Updated November 7, 2026.",
  icons: {
    icon: "/images/mobile_games/wordSprout/wordsprout_icon.png",
    apple: "/images/mobile_games/wordSprout/wordsprout_icon.png",
  },
};

export default function WordSproutPrivacyPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <Link href="/word-sprout" className={styles.backLink}>← Back to Word Sprout</Link>
        <article aria-labelledby="privacy-heading">
          <header className={styles.header}>
            <p className={styles.eyebrow}>Word Sprout · For parents and guardians</p>
            <h1 id="privacy-heading">Privacy Policy for Word Sprout</h1>
            <p><strong>Effective date:</strong> <time dateTime="2026-11-07">November 7, 2026</time></p>
            <dl className={styles.details}>
              <div><dt>Developer / Operator</dt><dd>Matthew McDaniel</dd></div>
              <div><dt>Mailing address</dt><dd>1021 Cedar Street, Greenville, MS 38701, United States</dd></div>
              <div><dt>App name</dt><dd>Word Sprout</dd></div>
              <div><dt>Contact email</dt><dd><a href="mailto:matthew.mcdanieliv@gmail.com">matthew.mcdanieliv@gmail.com</a></dd></div>
              <div><dt>Contact phone</dt><dd><a href="tel:+16623943587">(662) 394-3587</a></dd></div>
            </dl>
          </header>

          <section aria-labelledby="introduction">
            <h2 id="introduction">Introduction</h2>
            <p>Welcome to Word Sprout, operated by Matthew McDaniel ("we," "our," or "us"). We respect your privacy and are committed to protecting the personal information of our users, especially children and parents. This Privacy Policy explains how our mobile application handles information when you use Word Sprout.</p>
          </section>

          <section aria-labelledby="children">
            <h2 id="children">1. Children’s privacy</h2>
            <p>Word Sprout is an educational game designed for young children, built around a simple rule: <strong>children never create an account or enter their own information.</strong></p>
            <ul>
              <li>Only a parent or guardian can create an account, using their own email address.</li>
              <li>A parent sets up each child’s in-app profile by choosing a character and typing a first name. No last name, birthdate, photo, or contact information is requested.</li>
              <li>Children play using these parent-created profiles; they are never asked to provide personal information directly. Gameplay progress is saved under the profile.</li>
            </ul>
            <p>Parents can contact us to review their child’s profile information, request corrections or deletion, or request that we stop collecting or using information associated with the profile.</p>
            <p>We do not require a child to provide more information than is reasonably necessary to participate. Stopping collection or deleting information needed to save a profile may prevent that profile from continuing to work.</p>
          </section>

          <section aria-labelledby="collection">
            <h2 id="collection">2. Information we collect and how we use it</h2>
            <h3>From the parent</h3>
            <ul>
              <li><strong>Email address:</strong> used to create and secure your account.</li>
              <li><strong>Name:</strong> optional, if provided at sign-up.</li>
              <li><strong>Password:</strong> handled securely by our authentication provider. We do not have access to your password in plain text.</li>
            </ul>
            <h3>About each child profile, entered by the parent</h3>
            <ul>
              <li>First name.</li>
              <li>Chosen character or mascot.</li>
              <li>In-app progress, such as coins earned during gameplay, used only to track progress within the app. Coins have no monetary value and cannot be purchased or cashed out.</li>
            </ul>
            <h3>Store diagnostics</h3>
            <p>Apple and Google may collect diagnostic and usage information through their platforms, depending on your device settings and their own privacy policies. Any crash reports or general usage statistics made available to us are used to help find and fix bugs.</p>
            <p><strong>We do not collect</strong> precise location, contacts, photos, or camera data, and we do not ask children to submit personal information directly.</p>
          </section>

          <section aria-labelledby="storage">
            <h2 id="storage">3. How we store and protect information</h2>
            <p>Account and profile data is stored using Supabase, our backend, database, and authentication provider. Supabase processes this information to provide these services. Connections use HTTPS encryption, and access controls restrict parents to the profiles and data belonging to their own account.</p>
            <p>For information about Supabase’s own privacy practices, see the <a href="https://supabase.com/privacy">Supabase Privacy Policy</a>.</p>
            <p>We retain account, profile, and progress information to provide the app while your account is active. You can request deletion as described below.</p>
          </section>

          <section aria-labelledby="deletion">
            <h2 id="deletion">4. Account and data deletion</h2>
            <p>Parents can delete their account from within the app by opening <strong>Parent Portal → account menu</strong>. Deleting an account deletes:</p>
            <ul>
              <li>The parent’s account and login credentials.</li>
              <li>Every child profile created under that account.</li>
              <li>All associated progress and coins.</li>
            </ul>
            <p><strong>This action cannot be undone.</strong></p>
            <p>To request deletion outside the app, email <a href="mailto:matthew.mcdanieliv@gmail.com?subject=Word%20Sprout%20Data%20Deletion">matthew.mcdanieliv@gmail.com</a> from the email address associated with your account. You do not need to send your password or additional information about your child.</p>
            <p>If you no longer have access to your account email address, let us know. We may need to verify account ownership before disclosing, changing, or deleting information. Uninstalling the app does not delete your account. See <Link href="/word-sprout/delete-account">account and data deletion</Link> for the full request instructions, including requests to delete an individual child profile.</p>
          </section>

          <section aria-labelledby="third-parties">
            <h2 id="third-parties">5. Third-party services and advertising</h2>
            <ul>
              <li><strong>No advertisements:</strong> Word Sprout contains no third-party ads. Children are never shown banner ads, video ads, or external marketing.</li>
              <li><strong>No behavioral tracking or advertising SDKs:</strong> we do not use third-party analytics or advertising services that track users across apps or websites.</li>
              <li><strong>No in-app purchases</strong> are currently offered in Word Sprout.</li>
              <li><strong>We do not sell or rent personal information</strong> to anyone, for any purpose.</li>
            </ul>
          </section>

          <section aria-labelledby="links">
            <h2 id="links">6. External links</h2>
            <p>Word Sprout’s parent-facing screens may occasionally link to our support page or developer website. These are intended for adults; children’s gameplay screens do not contain outbound links.</p>
          </section>

          <section aria-labelledby="changes">
            <h2 id="changes">7. Changes to this Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. We encourage parents to check this page periodically.</p>
          </section>

          <section aria-labelledby="contact">
            <h2 id="contact">8. Contact us</h2>
            <p>If you have questions, concerns, or requests regarding this Privacy Policy or your family’s data, including requests to delete your data outside the app, please contact Matthew McDaniel:</p>
            <p><strong>Email:</strong> <a href="mailto:matthew.mcdanieliv@gmail.com">matthew.mcdanieliv@gmail.com</a><br />
              <strong>Phone:</strong> <a href="tel:+16623943587">(662) 394-3587</a><br />
              <strong>Mailing address:</strong> 1021 Cedar Street, Greenville, MS 38701, United States<br />
              <strong>Developer website:</strong> <a href="https://matthew.mobile">matthew.mobile</a></p>
            <p>This policy is hosted on <a href="https://matthew.mobile/word-sprout">matthew.mobile</a>, Word Sprout’s official app page.</p>
          </section>
        </article>
        <nav aria-label="Word Sprout policies and support" className={styles.footer}>
          <WordSproutLegalLinks />
        </nav>
      </div>
    </div>
  );
}
