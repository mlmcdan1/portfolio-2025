import type { Metadata } from "next";
import Link from "next/link";
import WordSproutDocument from "../WordSproutDocument";

export const metadata: Metadata = {
  title: "Word Sprout | Terms of Service",
  description: "Terms for parents and guardians using Word Sprout, including accounts, permitted use, gameplay coins, and support.",
};

export default function WordSproutTermsPage() {
  return (
    <WordSproutDocument title="Terms of Service" effectiveDate="2026-11-07">
      <section aria-labelledby="agreement">
        <h2 id="agreement">1. Who these terms apply to</h2>
        <p>These Terms of Service govern your use of Word Sprout and its associated account services, operated by Matthew McDaniel ("we," "our," or "us"). The account holder must be an adult parent or legal guardian who can enter into a binding agreement under applicable law. Children use the app through profiles managed by that adult.</p>
        <p>By creating an account or using the service as a parent or guardian, you agree to these terms. If you do not agree, do not create an account or use the service. Children are not asked to enter into this agreement themselves.</p>
      </section>
      <section aria-labelledby="accounts">
        <h2 id="accounts">2. Parent accounts and child profiles</h2>
        <p>Use your own email address when creating an account, keep your credentials secure, and provide accurate account information. You may create and manage profiles only for children for whom you are a parent or legal guardian.</p>
        <p>Supervise your child’s use of the app and its parent-facing features. Do not share your password with your child or anyone else. Contact support if you believe someone has accessed your account without permission.</p>
        <p>Agreement to these terms is separate from any parental notice or verifiable parental consent required by privacy law.</p>
      </section>
      <section aria-labelledby="privacy">
        <h2 id="privacy">3. Privacy and parental controls</h2>
        <p>Our <Link href="/word-sprout/privacy">Privacy Policy</Link> explains the information handled by Word Sprout and how parents can request access, correction, or deletion. These terms do not authorize additional collection or sharing beyond the practices described in that policy.</p>
      </section>
      <section aria-labelledby="license">
        <h2 id="license">4. Permission to use Word Sprout</h2>
        <p>Subject to these terms and applicable store license terms, you may use Word Sprout for personal, noncommercial family use. We and our licensors retain ownership of the app, artwork, characters, game content, and branding. You retain any rights you have in information you provide.</p>
        <p>Do not resell the app, distribute copies without permission, misuse its content, bypass security or access controls, access another family’s data, disrupt the service, or use it unlawfully. These restrictions do not limit uses permitted by applicable law.</p>
      </section>
      <section aria-labelledby="coins">
        <h2 id="coins">5. Gameplay progress, coins, and purchases</h2>
        <p>Coins and other progress indicators are features of the game. They have no monetary value, cannot be purchased or cashed out, and do not create an ownership interest in money or property. Word Sprout currently offers no in-app purchases or subscriptions.</p>
        <p>Progress may be affected by technical issues, updates, or account deletion. If purchases or subscriptions are introduced, their price and applicable terms will be presented before purchase.</p>
      </section>
      <section aria-labelledby="education">
        <h2 id="education">6. Educational use</h2>
        <p>Word Sprout provides educational play and practice. Learning outcomes vary, and we do not guarantee a particular reading level, academic result, or rate of progress. The app is intended to complement guidance from parents, caregivers, and educators.</p>
      </section>
      <section aria-labelledby="availability">
        <h2 id="availability">7. Updates and availability</h2>
        <p>We may update features, fix bugs, or temporarily interrupt service for maintenance or security. We do not guarantee uninterrupted or error-free operation. Some features require an internet connection and a supported device. Your internet or mobile provider’s charges may apply.</p>
        <p>If we discontinue the service, we will provide reasonable advance notice where practicable and any notice required by law.</p>
      </section>
      <section aria-labelledby="termination">
        <h2 id="termination">8. Closing or restricting an account</h2>
        <p>You can stop using Word Sprout at any time. Uninstalling the app does not delete your account or stored profiles. To delete them, use the Parent Portal account menu or follow our <Link href="/word-sprout/delete-account">account-deletion instructions</Link>.</p>
        <p>We may restrict or suspend access where reasonably necessary to address a material violation of these terms, a security risk, or a legal requirement. Where appropriate and lawful, we will explain the reason and provide an opportunity to resolve the issue. Contact support to ask about a restriction or request access to or deletion of your data.</p>
      </section>
      <section aria-labelledby="rights">
        <h2 id="rights">9. Warranties, responsibility, and your rights</h2>
        <p>To the extent permitted by applicable law, Word Sprout is provided on an "as is" and "as available" basis, without additional warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>
        <p>To the extent permitted by applicable law, we are not responsible for indirect or consequential losses arising from use of the service. Nothing in these terms excludes or limits liability for fraud, willful misconduct, gross negligence, or any liability or consumer right that cannot legally be excluded or limited. Any mandatory rights and remedies available under the laws that apply to you remain in effect.</p>
      </section>
      <section aria-labelledby="stores">
        <h2 id="stores">10. App store terms</h2>
        <p>Downloads and use are also subject to the applicable terms of the store and platform through which you obtained the app. For copies obtained from Apple’s App Store, Apple’s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standard End User License Agreement</a> applies to the app license unless a custom agreement is supplied through App Store Connect. These service terms supplement that license and do not replace it.</p>
        <p>Matthew McDaniel is responsible for Word Sprout’s account services and support. Apple and Google are not parties to these service terms. Applicable store license terms control any conflict concerning the app license.</p>
      </section>
      <section aria-labelledby="changes">
        <h2 id="changes">11. Changes to these terms</h2>
        <p>We may revise these terms and will post the updated version here with a new effective date. For material changes, we will provide notice and request agreement where required by applicable law. Changes do not remove rights that you already have under applicable law.</p>
      </section>
      <section aria-labelledby="contact">
        <h2 id="contact">12. Contact and questions</h2>
        <p>Contact Matthew McDaniel at <a href="mailto:matthew.mcdanieliv@gmail.com">matthew.mcdanieliv@gmail.com</a> for questions about these terms, account issues, or complaints. Please do not send passwords or unnecessary information about your child.</p>
      </section>
    </WordSproutDocument>
  );
}
