"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { id: "home", href: "/#home", label: "Home", color: "color-blue" },
  { id: "about-me", href: "/about", label: "About Me", color: "color-yellow" },
  { id: "showcase", href: "/showcase", label: "Showcase", color: "color-red" },
  { id: "contact", href: "/contact", label: "Contact", color: "" },
];

export default function SidebarNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header w-full border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-8">
        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-[var(--ink)] transition hover:bg-black/5 focus-ring"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex flex-col items-center gap-1">
            <span className="block h-0.5 w-6 rounded-full bg-[var(--ink)]" />
            <span className="block h-0.5 w-6 rounded-full bg-[var(--ink)]" />
            <span className="block h-0.5 w-6 rounded-full bg-[var(--ink)]" />
          </span>
        </button>
        <div className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Matthew McDaniel logo"
            width={36}
            height={36}
            priority
            className="h-9 w-9"
          />
          <span className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink)]">Matthew McDaniel</span>
          <span className="hidden rounded-full border border-black/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--muted)] sm:inline-block">
            Software Engineer
          </span>
        </div>
        <nav className="hidden lg:flex items-center gap-8 text-base leading-5 uppercase tracking-[0.06em] text-[var(--ink)]">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={item.href === pathname ? "page" : undefined}
              className={`navbar-link ${item.color}`}
            >
              <span className="navbar-link-label">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="lg:hidden fixed inset-0 z-40 bg-transparent"
            onClick={() => setIsOpen(false)}
          />
          <nav className="lg:hidden fixed left-4 right-4 top-[68px] z-50 rounded-2xl border border-black/10 bg-white shadow-[0_16px_40px_-28px_rgba(0,0,0,0.45)]">
            <div className="flex flex-col px-5 py-6 text-base leading-5 uppercase tracking-[0.06em] text-[var(--ink)]">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={item.href === pathname ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`navbar-link py-3 ${item.color}`}
                >
                  <span className="navbar-link-label">{item.label}</span>
                </Link>
              ))}
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
