"use client";

import { useEffect, useRef } from "react";
import { trackContactEvent } from "@/lib/firebase/analytics";

export default function ContactAnalytics() {
  const viewed = useRef(false);
  useEffect(() => {
    if (!viewed.current) {
      viewed.current = true;
      void trackContactEvent("page_view", { page_location: `${location.origin}/contact`, page_title: "Contact Matthew" });
    }
    function click(event: MouseEvent) {
      const anchor = (event.target as Element).closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const action = href.startsWith("mailto:") ? "email" : href.includes("linkedin.com") ? "linkedin" : href.includes("github.com") ? "github" : href.startsWith("/") ? "navigation" : null;
      const route = href.split(/[?#]/)[0] || "/";
      const destination = ["/", "/about", "/showcase", "/contact"].includes(route) ? route : action || "other";
      if (action) void trackContactEvent("contact_link_click", { action, destination, source: anchor.dataset.contactLink || "contact" });
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);

  return null;
}
