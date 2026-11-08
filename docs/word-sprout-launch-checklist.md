# Word Sprout store and privacy launch checklist

Reviewed November 7, 2026. Internal working checklist, not a public policy or a certification of compliance. The website implements the pages below using the app behavior supplied by the developer. The mobile app and its Supabase project were not audited in this repository.

## Public URLs after deployment

| Store field or purpose | URL |
| --- | --- |
| Marketing | https://matthew.mobile/word-sprout |
| Privacy policy | https://matthew.mobile/word-sprout/privacy |
| Service terms | https://matthew.mobile/word-sprout/terms |
| Support | https://matthew.mobile/word-sprout/support |
| Google Play account deletion | https://matthew.mobile/word-sprout/delete-account |

The deletion page offers a manual email request, not an automated deletion integration. Confirm the mailbox works and assign responsibility for verifying and completing requests. Google permits a support email as the request mechanism on the linked web resource.

## Resolve before representing the app as ready

- [x] Operator confirmed by Matthew: Matthew McDaniel, publishing as an individual. Public pages use his existing portfolio contact, matthew.mcdanieliv@gmail.com, and matthew.mobile. No separate company is represented. Match the app and store disclosures to these details.
- [x] Matthew supplied and authorized the public mailing address: 1021 Cedar Street, Greenville, MS 38701, United States. Added to the privacy policy and shared support/terms/deletion header.
- [x] Matthew supplied the public contact telephone number: (662) 394-3587. Added clickable phone links to the privacy policy and shared support/terms/deletion header.
- [ ] Confirm matthew.mcdanieliv@gmail.com receives Word Sprout support and privacy requests and that the advertised developer website is accessible.
- [ ] Confirm exactly what the release build and every SDK collect or transmit: authentication identifiers, parent details, child profiles, progress, device/network identifiers, server access logs, diagnostics, and analytics. Reconcile the privacy policy and store answers against actual behavior. Do not mark “no data collected” merely because a parent enters profile information.
- [ ] Establish and disclose actual retention periods or concrete criteria for account/profile data, inactive accounts, logs, backups, and deletion requests, including any retained categories and reasons. Confirm deletion propagation and backup expiry with Supabase. Current pages intentionally do not promise a made-up number of days or instant backup removal; final disclosures need this review.
- [ ] Have a qualified children's privacy reviewer assess COPPA applicability, the 2025 amended rule, direct notice, verifiable parental consent, parental access/deletion, provider safeguards, written retention policy, and security program. Parent registration, accepting service terms, email verification, and a parental gate do not automatically establish legally sufficient parental consent.
- [ ] Select launch countries and assess their children's privacy and consumer requirements. These drafts do not establish worldwide compliance. Decide whether additional rights, transfer, representative, or contact disclosures are needed for the selected territories.
- [ ] Review the Terms of Service for the confirmed operator and jurisdictions before release. These are service terms, not a custom Apple EULA; they preserve mandatory consumer rights and do not invent a governing state or arbitration process.

## Mobile app work to verify in the app repository

- [ ] Add accessible Privacy Policy, Terms of Service, Support, and Delete Account links to parent-facing screens. Present the terms before account creation with a clear adult agreement flow; keep consent to privacy-law processing separate where required.
- [ ] For Apple's Kids Category, put outbound links and other adult-only actions behind an appropriate parental gate. A parental gate is distinct from verifiable parental consent.
- [ ] Verify the claimed Parent Portal → account menu deletion flow is shipped, discoverable, and actually removes the parent auth account, every child profile, progress, and coins, including related records. Deactivation or removing only the login is insufficient.
- [ ] Exercise a complete external deletion request, including ownership verification, deletion, and confirmation. Document the actual completion time; state any exceptions or retained data in the public disclosures. Do not collect unnecessary child details or passwords to verify a request.
- [ ] Verify access rules prevent one family from reading or changing another family's records; check that service credentials are never included in the app bundle.
- [ ] Confirm no ads, behavioral tracking, in-app purchases, subscriptions, child-facing outbound links, or unexpected permissions are present, as claimed. Update policies before introducing any of them.
- [ ] Review the release build's SDK privacy manifests, required-reason APIs, permissions, data transmission, encryption/export-compliance answers, and platform-specific declarations as applicable.

## Store submission

- [ ] Deploy the site and open each public HTTPS URL on a phone without signing in. Check contact links and deletion instructions.
- [ ] Apple: fill in Privacy Policy URL, Support URL, App Privacy answers, age rating/Kids Category selection, and review access credentials/instructions where needed. Keep Apple's Standard EULA unless deliberately adopting a reviewed custom EULA through App Store Connect. Service terms do not replace that license. Apple applies its standard license automatically; a separate custom Terms of Service page is not a universal submission requirement.
- [ ] Google Play: fill in privacy policy URL, account-deletion URL, Data safety/deletion answers, target audience and Families declarations, content rating, app access instructions, and any testing/developer verification requirements shown for the account.
- [ ] Verify all store disclosures match the released app and providers. Adding website pages does not fill in store forms or change mobile app behavior.

Individual enrollment does not require forming a separate corporation or LLC. Apple accepts individuals and sole proprietors. That does not determine any separate local business-license or tax obligations; review the applicable Mississippi and Greenville requirements for the actual activity rather than treating App Store enrollment as a business license.

## Official references

- [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) — privacy policy, account deletion, support, Kids Category, parental gates, and review requirements.
- [Apple license agreement configuration](https://developer.apple.com/help/app-store-connect/manage-app-information/provide-a-custom-license-agreement/) — standard license versus custom EULA.
- [Apple Standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/).
- [Apple individual and organization enrollment](https://developer.apple.com/programs/enroll/).
- [Mississippi business setup guidance](https://www.sos.ms.gov/business-services/start-your-business).
- [Google Play account-deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en) — in-app and outside-app deletion requests, including email pathways.
- [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en).
- [Google Play Families requirements](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en).
- [FTC COPPA rule and amendments](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa) — use the current amended rule; some older FAQs predate the amendments.
- [FTC COPPA FAQs](https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions) — operator contact disclosures, parental notice and consent, and parental rights.
