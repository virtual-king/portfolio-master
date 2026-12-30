"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
export default function Navbar({ routes }: { routes: Record<string, string> }) {
  const path = usePathname(),
    [open, set] = useState(false),
    ref = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          ref.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <Link className="brand" href="/" onClick={() => set(false)}>
          <span>DB</span>Dipendra Bhatta
        </Link>
        <button
          ref={ref}
          className="menu"
          aria-controls="pages"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? "Close ×" : "Menu ☰"}
        </button>
        <nav id="pages" aria-label="Main" className={open ? "open" : ""}>
          {Object.entries(routes)
            .slice(1)
            .map(([href, name]) => (
              <Link
                key={href}
                aria-current={path === href ? "page" : undefined}
                onClick={() => set(false)}
                href={href}
              >
                {name}
              </Link>
            ))}
        </nav>
      </div>
    </header>
  );
}
