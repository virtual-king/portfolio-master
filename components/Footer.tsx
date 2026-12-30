import { identity as me } from "@/app/portfolio";
import { routes } from "@/app/seo";
import Link from "next/link";
export default function Footer() {
  return (
    <footer>
      <div className="wrap columns">
        <div>
          <strong>{me.name}</strong>
          <p>Kathmandu, Nepal</p>
          <a href={"mailto:" + me.email}>{me.email}</a>
        </div>
        <nav aria-label="Site directory">
          {Object.entries(routes).map(([url, label]) => (
            <Link href={url} key={url}>
              {label}
            </Link>
          ))}
        </nav>
        <div>
          {Object.entries(me.profiles).map(([name, url]) => (
            <a key={url} href={url}>
              {name} ↗
            </a>
          ))}
          <a href={me.resume} download>
            Download résumé ↓
          </a>
        </div>
      </div>
    </footer>
  );
}
