"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type Stat = readonly [value: string, label: string, href: string];

export default function Stats({ items }: { items: readonly Stat[] }) {
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = strip.current;
    if (!element || !window.IntersectionObserver || !Element.prototype.animate)
      return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tracks = Array.from(
      element.querySelectorAll<HTMLElement>(".digit-track"),
    );
    let animations: Animation[] = [];
    const stop = () => {
      element.classList.remove("rolling");
      animations.forEach((animation) => animation.cancel());
      animations = [];
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          stop();
          return;
        }
        if (
          entry.intersectionRatio < 0.4 ||
          reduced.matches ||
          animations.length
        )
          return;
        element.classList.add("rolling");
        animations = tracks.map((track) => {
          const steps = track.childElementCount - 1;
          return track.animate(
            [
              { transform: "translateY(0)" },
              { transform: "translateY(-" + steps + "em)" },
            ],
            { duration: 1800, easing: "cubic-bezier(.25,.45,.25,1)" },
          );
        });
        animations[0].onfinish = () => element.classList.remove("rolling");
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(element);
    reduced.addEventListener("change", stop);
    return () => {
      stop();
      observer.disconnect();
      reduced.removeEventListener("change", stop);
    };
  }, []);
  return (
    <div className="stats" ref={strip}>
      {items.map(([value, label, to]) => (
        <Link key={label} href={to} aria-label={value + " " + label}>
          <strong aria-hidden="true">
            <span className="stat-final">{value}</span>
            <span className="stat-reels">
              {Array.from(value, (char, i) => {
                if (!/\d/.test(char)) return char;
                const steps =
                  Number(char) +
                  (i > 0 && /\d/.test(value.slice(0, i)) ? 10 : 0);
                return (
                  <span key={i} className="digit">
                    <span
                      className="digit-track"
                      style={{ transform: "translateY(-" + steps + "em)" }}
                    >
                      {Array.from({ length: steps + 1 }, (_, n) => (
                        <span key={n} data-digit={n % 10} />
                      ))}
                    </span>
                  </span>
                );
              })}
            </span>
          </strong>
          {label}
        </Link>
      ))}
    </div>
  );
}
