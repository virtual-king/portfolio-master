import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

// Server-rendered at build time. Drop a matching file in public/images/evidence.
export default function Evidence({
  slug,
  label,
}: {
  slug: string;
  label: string;
}) {
  const file = ["webp", "jpg", "jpeg", "png"]
    .map((ext) => slug + "." + ext)
    .find((name) =>
      existsSync(
        path.join(process.cwd(), "public", "images", "evidence", name),
      ),
    );
  return (
    <div className="evidence">
      {file ? (
        <a href={"/images/evidence/" + file}>
          <Image
            src={"/images/evidence/" + file}
            alt={label}
            width={1120}
            height={700}
            sizes="(max-width: 740px) 90vw, 700px"
          />
        </a>
      ) : (
        <div className="evidence-placeholder">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="32"
            height="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="2" y="3" width="20" height="18" rx="3" />
            <circle cx="8" cy="9" r="2" />
            <path d="m3 18 5-5 3 3 5-6 6 7" />
          </svg>
          <strong>{label}</strong>
          <span>Coming soon</span>
        </div>
      )}
    </div>
  );
}
