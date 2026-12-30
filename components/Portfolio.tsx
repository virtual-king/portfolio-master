import Link from "next/link";
import Image from "next/image";
import {
  Id,
  identity as me,
  studies,
  highlight,
  capabilities,
} from "@/app/portfolio";
export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="intro">
      <span className="label">{label}</span>
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}
export function Actions({ home = false }) {
  return (
    <div className="actions">
      <Link className="btn" href={home ? "/projects" : "/contact"}>
        {home ? "Explore My Case Studies" : "Contact Dipendra"}{" "}
        <span aria-hidden>↗</span>
      </Link>
      <a className="btn outline" href={me.resume} download>
        Download Résumé <span aria-hidden>↓</span>
      </a>
    </div>
  );
}
export function Portrait() {
  return (
    <div className="portrait">
      <Image
        src={me.portrait}
        width={1280}
        height={1254}
        priority
        sizes="(max-width: 740px) 65vw, (max-width: 1280px) 40vw, 480px"
        alt="Dipendra Bhatta in a black suit"
      />
    </div>
  );
}
export function Logo({ id }: { id: Id }) {
  return (
    <Image
      className="logo"
      src={"/images/experience/" + studies[id].logo}
      width={64}
      height={64}
      alt=""
    />
  );
}
export function Cards({
  list,
  directory = false,
}: {
  list: Id[];
  directory?: boolean;
}) {
  const Title = directory ? "h2" : "h3";
  return (
    <div className="columns">
      {list.map((id) => {
        const s = studies[id];
        return (
          <Link className="card" key={id} href={"/projects/" + id}>
            <div className="project-name">
              <Logo id={id} />
              <Title>{s.company}</Title>
            </div>
            <span className="label">{s.category}</span>
            <p>{s.title}</p>
            <strong>{highlight(id)}</strong>
            <span className="btn case-button">
              Read case study <span aria-hidden="true">→</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
const summaries: typeof capabilities = [
  [
    "International SEO",
    "I use search intent and technical audits to decide which pages need work across five markets.",
    "zegal-seo",
  ],
  [
    "Performance marketing",
    "I plan admissions campaigns and compare the cost of form submissions with the cost of calls.",
    "bernhardt-college",
  ],
  [
    "Marketing analytics",
    "I track property inquiries and recruitment leads separately, then measure how many applicants were hired.",
    "lalpurja-nepal",
  ],
];
export function Skills({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={compact ? "columns expertise compact" : "columns expertise"}
    >
      {(compact ? summaries : capabilities).map(([name, text, id], index) => (
        <article key={name}>
          <span className="expert-index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3>{name}</h3>
          <p>{text}</p>
          <Link href={"/projects/" + id}>{studies[id].company} →</Link>
        </article>
      ))}
    </div>
  );
}
export function Heading({
  title,
  to,
  label,
}: {
  title: string;
  to: string;
  label: string;
}) {
  return (
    <div className="row heading">
      <h2>{title}</h2>
      <Link href={to}>{label} →</Link>
    </div>
  );
}
export function Career({ list, full = false }: { list: Id[]; full?: boolean }) {
  if (!full)
    return (
      <ul className="career-list">
        {list.map((id) => {
          const s = studies[id];
          return (
            <li key={id}>
              <Link href={"/projects/" + id}>
                <span className="label">{s.period}</span>
                <strong>{s.company}</strong>
                <span>{s.role.split(" · ")[0]}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  return (
    <div>
      {list.map((id) => {
        const s = studies[id];
        return (
          <article key={id} className="career">
            <Logo id={id} />
            <div>
              <span className="label">{s.period}</span>
              <h3>{s.company}</h3>
              <p>{s.role}</p>

              <p>{s.overview}</p>
              <ul>
                {s.work.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {id === "bernhardt-college" || id === "lalpurja-nepal" ? (
                <ul>
                  {s.results.map((result) => (
                    <li key={result}>
                      <strong>{result}</strong>
                    </li>
                  ))}
                </ul>
              ) : (
                <strong>{highlight(id)}</strong>
              )}
            </div>
            <Link href={"/projects/" + id}>
              View work <span className="sr-only">at {s.company}</span> →
            </Link>
          </article>
        );
      })}
    </div>
  );
}
