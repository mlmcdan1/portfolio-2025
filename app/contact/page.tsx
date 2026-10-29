import type { Metadata } from "next";
import ContactPhone from "./ContactPhone";
import ContactAnalytics from "./ContactAnalytics";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Say hello · Matthew McDaniel",
  description: "A project, an opportunity, or just a hello. Get in touch with Matthew McDaniel.",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.contactIntro}>
          <div>
            <p className={styles.eyebrow}>Matthew McDaniel / Contact</p>
            <h1 className={styles.heading}>Say hello<span>.</span></h1>
            <p className={styles.introCopy}>Big idea? Small question? Just saying hey?</p>
          </div>
          <div className={styles.emailRow}>
            <span className={styles.emailLabel}>More of an email person?</span>
            <a className={styles.email} href="mailto:matthew.mcdanieliv@gmail.com" data-contact-link="header_email">matthew.mcdanieliv@gmail.com <span aria-hidden="true">↗</span></a>
          </div>
        </header>
        <section className={styles.stage} aria-label="Say hello to Matthew">
          <ContactPhone />
          <aside className={styles.note}>
            <p>Say it<br /><span>out loud.</span></p>
            <svg viewBox="0 0 150 100" fill="none" aria-hidden="true"><path d="M8 12C80-8 130 24 94 54C65 79 53 40 81 40C106 40 111 72 139 84M119 84L141 85L137 64" /></svg>
          </aside>
          <span className={styles.helloOrbit} aria-hidden="true">hello!</span>
        </section>
        <footer className={styles.footer}>
          <span>Matthew McDaniel · Georgia, USA</span>
          <div><a href="https://www.linkedin.com/in/matthewlmcdanieliv/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/mlmcdan1" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
          <span>Ideas welcome. Always.</span>
        </footer>
        <ContactAnalytics />
      </div>
    </div>
  );
}
