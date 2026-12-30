import Evidence from "@/components/Evidence";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { meta, Schema, host, person } from "../../seo";
import {
  ids,
  studies,
  Study,
  Id,
  markets,
  number,
  growth,
  identity,
} from "../../portfolio";
import { Actions, Cards } from "@/components/Portfolio";
import { TEAM_WORKS } from "../data";
const photographs: Partial<Record<Id, string>> = {
  "changan-deepal": "/images/projects/changan.jpg",
  "bernhardt-college": "/images/projects/bernhardt.jpeg",
};
function banner(id: Id) {
  return photographs[id] ?? "/images/experience/" + studies[id].logo;
}
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return ids.map((id) => ({ id }));
}
function lookup(id: string) {
  if (!ids.includes(id as Id)) notFound();
  return id as Id;
}
export async function generateMetadata({ params }: Props) {
  const id = lookup((await params).id),
    s = studies[id];
  return meta(
    "/projects/" + id,
    s.company + " · " + s.title,
    s.overview,
    banner(id),
  );
}
const evidence: Partial<Record<Id, string>> = {
  "zegal-seo": "Zegal search performance reports",
  "bernhardt-college": "Admissions campaign reports and website mockups",
  "lalpurja-nepal": "Property and recruitment campaign reports",
  "happy-mountain": "Website redesign comparison",
  "somtu-digital-media": "Campus media and program promotions",
  "sums-nepal": "Entrepreneurship workshop photographs",
  coer: "Campus event photographs",
};
function Gallery() {
  return (
    <section id="gallery">
      <h2>Campaign gallery</h2>
      <p>
        I coordinated talent, production schedules and creative direction with
        the photography team. These links open published posts and reels.
      </p>
      <div className="gallery">
        {TEAM_WORKS.map((w, i) => (
          <a key={w.id} href={w.instagramUrl}>
            <Image
              width={420}
              height={420}
              sizes="(max-width:700px) 43vw, 250px"
              src={w.image}
              alt={w.description + " · campaign frame " + (i + 1)}
            />
            {w.description} ↗
          </a>
        ))}
      </div>
    </section>
  );
}
function Results({ study: s }: { study: Study }) {
  return (
    <section id="results">
      <h2>Results</h2>
      {s.comparisons && (
        <figure>
          <figcaption>
            {s.company} ·{" "}
            {s.company === studies["bernhardt-college"].company
              ? "First two reporting periods"
              : s.period}
          </figcaption>
          {s.comparisons.map(([label, a, b, unit]) => (
            <div className="chart" key={label}>
              <h3>{label}</h3>
              {[a, b].map((n, i) => (
                <div key={n}>
                  <span>{i ? "After" : "Before"}</span>
                  <i
                    aria-hidden
                    style={{
                      width: (n / (unit === "%" ? 100 : b)) * 100 + "%",
                    }}
                  />
                  <b>
                    {number(n)}
                    {unit === "+" && !i ? "" : unit}
                  </b>
                </div>
              ))}
              {unit === "" && <strong>≈ {growth(a, b)}% increase</strong>}
            </div>
          ))}
        </figure>
      )}
      <ul>
        {s.results.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </section>
  );
}
export default async function Detail({ params }: Props) {
  const id = lookup((await params).id),
    s: Study = studies[id],
    path = "/projects/" + id;
  const crumbs = [
    ["Home", "/"],
    ["Case studies", "/projects"],
    [s.company, path],
  ];
  return (
    <div className="wrap" data-study={id}>
      <Schema
        items={[
          {
            "@type": "CreativeWork",
            name: s.title,
            description: s.overview,
            url: host + path,
            author: { "@id": person },
            image: host + banner(id),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map(([name, p], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: host + p,
            })),
          },
        ]}
      />
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/projects">Case studies</Link>{" "}
        / {s.company}
      </nav>
      <div className={photographs[id] ? "case-banner photo" : "case-banner"}>
        <Image
          src={banner(id)}
          alt={
            id === "changan-deepal"
              ? "Changan Deepal electric vehicle"
              : id === "bernhardt-college"
                ? "Kathmandu BernHardt College campus"
                : ""
          }
          fill
          priority
          sizes="(max-width:1280px) 90vw, 1160px"
        />
      </div>
      <div className="intro case-intro">
        <h1>
          {s.company} <span>{s.title}</span>
        </h1>
        <p>{s.overview}</p>
        <p>
          By {identity.name} · {s.role}
          <br />
          {s.period} · {s.industry}
        </p>
      </div>
      <div className="detail">
        <nav aria-label="On this page">
          <a href="#challenge">Challenge</a>
          <a href="#strategy">Strategy</a>
          <a href="#results">Results</a>
          {id === "changan-deepal" && <a href="#gallery">Gallery</a>}
          <a href="#learning">What I learned</a>
        </nav>
        <div>
          <section id="challenge">
            <h2>The challenge</h2>
            <p>{s.challenge}</p>
            <h3>Research and diagnosis</h3>
            <p>{s.research}</p>
            {id === "zegal-seo" && (
              <ul className="markets">
                {markets.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            )}
          </section>
          <section id="strategy">
            <h2>Strategy</h2>
            <p>{s.strategy}</p>
            <h3>What I did</h3>
            <ol>
              {s.work.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            <h3>Tools and methods</h3>
            <p>{s.tools.join(" · ")}</p>
          </section>
          <Results study={s} />
          {evidence[id] && <Evidence slug={id} label={evidence[id]!} />}
          {id === "somtu-vmag" && (
            <figure>
              <Image
                src="/images/experience/vmag2.jpg"
                width={1440}
                height={1000}
                sizes="(max-width:740px) 90vw,680px"
                className="w-full h-auto"
                alt="Members of SOMTU VMAG gathered for a team photo"
              />
              <figcaption>SOMTU video magazine team</figcaption>
            </figure>
          )}
          {id === "changan-deepal" && <Gallery />}
          <section id="learning">
            <h2>What I learned</h2>
            <p>{s.learning}</p>
            <Actions />
          </section>
        </div>
      </div>
      <section>
        <h2>Related case studies</h2>
        <Cards
          list={s.related.filter((key): key is Id => ids.includes(key as Id))}
        />
      </section>
    </div>
  );
}
