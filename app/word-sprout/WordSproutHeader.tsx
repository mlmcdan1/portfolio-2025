"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./word-sprout.module.css";

export default function WordSproutHeader({ appIcon }: { appIcon: string }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    const dismissEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissEscape);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={styles.header}>
      <a href="#word-sprout-heading" onClick={() => setOpen(false)} aria-label="Word Sprout, back to top" className={styles.brand}>
        <Image src={appIcon} alt="" width={1254} height={1254} sizes="48px" priority className={styles.brandIcon} />
        <span>Word Sprout</span>
      </a>
      <div className={styles.menu}>
        <button ref={buttonRef} type="button" className={styles.menuButton} aria-label="Word Sprout menu" aria-expanded={open} aria-controls="word-sprout-navigation" onClick={() => setOpen((previous) => !previous)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            {[5, 12, 19].flatMap((x) => [5, 12, 19].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />))}
          </svg>
        </button>
        {open ? (
          <nav id="word-sprout-navigation" aria-label="Word Sprout navigation" onClick={() => setOpen(false)}>
            <a href="#launch">Launch details <span aria-hidden="true">↓</span></a>
            <a href="#maker">Meet the maker <span aria-hidden="true">↓</span></a>
            <Link href="/word-sprout/support">Contact &amp; support <span aria-hidden="true">↗</span></Link>
            <Link href="/word-sprout/privacy">Privacy policy <span aria-hidden="true">↗</span></Link>
            <Link href="/word-sprout/terms">Terms of Service <span aria-hidden="true">↗</span></Link>
            <Link href="/word-sprout/delete-account">Delete account <span aria-hidden="true">↗</span></Link>
            <Link href="/">Matthew&apos;s portfolio <span aria-hidden="true">↗</span></Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
