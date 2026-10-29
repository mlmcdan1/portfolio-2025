import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import styles from "./word-sprout.module.css";
import WordSproutHeader from "./WordSproutHeader";

const appIcon = "/images/mobile_games/wordSprout/wordsprout_icon.png";

export const metadata: Metadata = {
  title: "Word Sprout | A Learning Game for Kids — Coming Soon",
  description: "The official home of Word Sprout, a learning game for kids by Matthew McDaniel. Coming soon to the App Store and Google Play.",
  icons: { icon: appIcon, apple: appIcon },
  openGraph: {
    title: "Word Sprout — Little minds. Big possibilities.",
    description: "A learning game for kids by Matthew McDaniel. Coming soon to iOS and Android.",
    type: "website",
  },
};

function Sprout({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <path d="M40 69V38" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 46C14 46 9 25 9 25c28-6 31 21 31 21Z" fill="#84ad5b" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 37C40 11 66 9 66 9c2 27-26 28-26 28Z" fill="#d1ea71" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function StoreAvailability() {
  return (
    <ul className={styles.stores} aria-label="Upcoming store availability">
      <li className={styles.storeBadge}>
        <FaGooglePlay aria-hidden="true" className="h-7 w-7 shrink-0" />
        <div><span>Coming soon to</span><strong>Google Play</strong></div>
      </li>
      <li className={styles.storeBadge}>
        <FaApple aria-hidden="true" className="h-8 w-8 shrink-0" />
        <div><span>Coming soon to</span><strong>App Store</strong></div>
      </li>
    </ul>
  );
}

export default function WordSproutPage() {
  return (
    <div className={styles.page}>
      <WordSproutHeader appIcon={appIcon} />

      <section aria-labelledby="word-sprout-heading" className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>A learning game for kids</p>
          <h1 id="word-sprout-heading" className={styles.headline}>
            Little minds.<br />Big possibilities.
          </h1>
          <p className={styles.description}>Meet Word Sprout. A little more play, a little more learning, and room to grow.</p>
          <StoreAvailability />
          <p className={styles.availability}>Something good is growing. Coming soon to iOS and Android.</p>
        </div>

        <figure className={styles.productFigure}>
          <div className={styles.stage}>
            <div aria-hidden="true" className={`${styles.floatingCard} ${styles.leftCard}`}>
              <span className={styles.cardLabel}>Made for curious little minds</span>
              <div className={styles.letterTiles}>{["W", "O", "R", "D"].map((letter) => <span key={letter}>{letter}</span>)}</div>
              <p>A little play.<br /><strong>A little possibility.</strong></p>
            </div>

            <div className={styles.phone} aria-hidden="true">
              <div className={styles.phoneScreen}>
                <span className={styles.phoneIsland} />
                <span className={styles.phoneCaption}>A new beginning</span>
                <Image src={appIcon} alt="" width={1254} height={1254} priority sizes="(min-width: 768px) 128px, 104px" className={styles.phoneIcon} />
                <span className={styles.phoneTitle}>Word<br />Sprout.</span>
                <Sprout className={styles.phoneSprout} />
                <span className={styles.phoneStatus}>Growing toward launch</span>
                <span className={styles.phoneHome} />
              </div>
            </div>

            <div aria-hidden="true" className={`${styles.floatingCard} ${styles.rightCard}`}>
              <div className={styles.cardHeading}><span>Room to grow</span><span>✳</span></div>
              <Sprout className="mx-auto my-5 h-24 w-24 text-[#193e2d]" />
              <p>Word Sprout</p>
              <span className={styles.cardPill}>Kids&apos; learning game</span>
            </div>
          </div>
          <figcaption className={styles.previewCaption}>Branded preview · Gameplay screenshots coming soon</figcaption>
        </figure>
      </section>

      <section id="launch" aria-labelledby="launch-heading" className={styles.launch}>
        <div className={styles.launchInner}>
          <div>
            <p className={styles.eyebrow}>Next stop: your pocket</p>
            <h2 id="launch-heading" className={styles.sectionHeading}>A little more growing.<br />Then, it&apos;s yours.</h2>
          </div>
          <div>
            <p className="max-w-md text-lg leading-relaxed text-[#3c5545]">Word Sprout is preparing for launch on the App Store and Google Play. Store links and a release date will appear here when they&apos;re ready.</p>
            <p className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em]"><span className="h-1.5 w-1.5 rounded-full bg-[#53794b]" />Coming soon · iOS + Android</p>
          </div>
        </div>
      </section>

      <section id="maker" aria-labelledby="maker-heading" className={styles.maker}>
        <div>
          <p className={styles.eyebrow}>The person behind the game</p>
          <h2 id="maker-heading" className={styles.sectionHeading}>Made by Matthew.</h2>
        </div>
        <div>
          <p className="max-w-xl text-xl leading-relaxed">I&apos;m Matthew McDaniel, a software engineer and dad to two boys. Word Sprout is my learning game for kids, and this is its official home as I get ready to launch. If you&apos;re a parent, caregiver, or simply curious about the game, I&apos;d love to hear from you.</p>
          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
            <Link href="/about" className={styles.textLink}>Meet the developer <span aria-hidden="true">↗</span></Link>
            <Link href="/showcase" className={styles.textLink}>More of my work <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p className={styles.footerBrand}>Word Sprout<span>© 2026 Matthew McDaniel</span></p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href="mailto:matthew.mcdanieliv@gmail.com?subject=Word%20Sprout" className={styles.textLink}>Contact &amp; support</a>
            <Link href="/" className={styles.textLink}>Back to portfolio</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
