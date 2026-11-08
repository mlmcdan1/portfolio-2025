import type { ReactNode } from "react";
import Link from "next/link";
import WordSproutLegalLinks from "./WordSproutLegalLinks";
import styles from "./privacy/privacy.module.css";

export default function WordSproutDocument({
  title,
  effectiveDate,
  children,
}: {
  title: string;
  effectiveDate?: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <Link href="/word-sprout" className={styles.backLink}>← Back to Word Sprout</Link>
        <article aria-labelledby="document-heading">
          <header className={styles.header}>
            <p className={styles.eyebrow}>Word Sprout · For parents and guardians</p>
            <h1 id="document-heading">{title}</h1>
            {effectiveDate ? <p><strong>Effective date:</strong> <time dateTime={effectiveDate}>{new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${effectiveDate}T00:00:00Z`))}</time></p> : null}
            <p>Matthew McDaniel · <a href="mailto:matthew.mcdanieliv@gmail.com">matthew.mcdanieliv@gmail.com</a></p>
            <p><strong>Phone:</strong> <a href="tel:+16623943587">(662) 394-3587</a></p>
            <p><strong>Mailing address:</strong> 1021 Cedar Street, Greenville, MS 38701, United States</p>
          </header>
          {children}
        </article>
        <nav aria-label="Word Sprout policies and support" className={styles.footer}>
          <WordSproutLegalLinks />
        </nav>
      </div>
    </div>
  );
}
