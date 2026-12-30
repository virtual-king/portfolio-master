import {
  Actions,
  Portrait,
  Heading,
  Cards,
  Skills,
  Career,
} from "@/components/Portfolio";
import { identity as me, studies, totals, growth, number } from "./portfolio";
import { meta } from "./seo";
import Link from "next/link";
export const metadata = meta(
  "/",
  "Data-Driven Digital Marketing Specialist in Nepal",
  "Dipendra Bhatta is a digital marketing specialist in Kathmandu, Nepal. Explore international SEO, paid media, creative campaigns and their results.",
);
const [, start, end] = studies["zegal-seo"].comparisons[0];
const stats = [
  [me.years, "Marketing experience", "/experience"],
  [
    "+" + growth(start, end) + "%",
    "Zegal · monthly organic traffic",
    "/projects/zegal-seo",
  ],
  [
    totals.inquiries,
    "Lalpurja · property inquiries",
    "/projects/lalpurja-nepal",
  ],
  [totals.backlinks, "Zegal · backlinks acquired", "/projects/zegal-seo"],
];
export default function Home() {
  return (
    <div className="wrap">
      <div className="hero">
        <div>
          <div className="label location">Kathmandu, Nepal</div>
          <h1>
            Dipendra Bhatta <span>— {me.role}</span>
          </h1>
          <p>
            I work in international SEO, performance marketing and brand
            activation. I use marketing analytics to decide where to invest,
            what to publish and how to measure results. I’ve led creative teams
            in Nepal and worked across five international search markets. I hold
            an MBA in Marketing and a B.Tech in Computer Science Engineering.
          </p>
          <Actions home />
        </div>
        <Portrait />
      </div>
      <div className="stats">
        {stats.map(([value, text, to]) => (
          <Link href={to} key={text}>
            <strong>{value}</strong>
            {text}
          </Link>
        ))}
      </div>
      <section>
        <Heading
          title="Featured case studies"
          label="All projects"
          to="/projects"
        />
        <Cards
          list={[
            "zegal-seo",
            "changan-deepal",
            "bernhardt-college",
            "lalpurja-nepal",
          ]}
        />
      </section>
      <section>
        <Heading title="Areas of Expertise" label="All skills" to="/skills" />
        <Skills limit={3} />
      </section>
      <section>
        <Heading
          title="Career highlights"
          label="Full timeline"
          to="/experience"
        />
        <Career list={["bernhardt-college", "changan-deepal", "zegal-seo"]} />
      </section>
      <section>
        <Heading
          title="International experience"
          label="Awards & recognition"
          to="/achievements"
        />
        <p>
          I worked across five search markets at Zegal, collaborated with Dutch
          students on entrepreneurship workshops in Nepal and received
          scholarships for language and cultural programs in Beijing and
          Nanchang.
        </p>
      </section>
      <section>
        <Heading
          title="Marketing insights"
          label="More insights"
          to="/insights"
        />
        <h3>What does search growth look like across five markets?</h3>
        <p>
          At Zegal, monthly organic traffic grew from {number(start)} to{" "}
          {number(end)} visitors. The first question I ask about that change is
          which local queries brought readers to the right page.
        </p>
        <Link href="/insights#markets">Read the field note →</Link>
      </section>
      <section>
        <h2>Professional opportunities</h2>
        <p>
          I’m open to marketing roles in Nepal and remote positions with
          international teams. I’d welcome a conversation about your search,
          performance marketing or content priorities.
        </p>
        <Actions />
      </section>
    </div>
  );
}
