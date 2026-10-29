"use client";

import { usePathname } from "next/navigation";
import SidebarNav from "@/components/SidebarNav";
import BackgroundShapes from "@/components/BackgroundShapes";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isWordSprout = pathname === "/word-sprout" || pathname.startsWith("/word-sprout/");

  if (isWordSprout) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <div className="relative min-h-screen bg-[var(--paper)]">
      <SidebarNav />
      <BackgroundShapes />
      <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-20 sm:pt-20 sm:px-8">
        {children}
      </main>
    </div>
  );
}
