"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
declare global {
  interface Window {
    dataLayer?: Record<string, string>[];
  }
}
export function track(event: string, id = "") {
  (window.dataLayer ??= []).push({ event, portfolio_item: id });
}
export function Tracker() {
  const path = usePathname();
  useEffect(() => {
    if (path.startsWith("/projects/") && document.querySelector("[data-study]"))
      track(
        "case_study_view",
        document.querySelector("[data-study]")!.getAttribute("data-study")!,
      );
    function click(e: MouseEvent) {
      const a = (e.target as Element).closest("a");
      if (!a) return;
      if (a.hasAttribute("download")) track("resume_download");
      else if (a.protocol === "mailto:") track("email_click");
      else if (a.hostname === "www.linkedin.com") track("linkedin_click");
      else if (a.hostname && a.hostname !== location.hostname)
        track("outbound_click", a.hostname);
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [path]);
  return null;
}
