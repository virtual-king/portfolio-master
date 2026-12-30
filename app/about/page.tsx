import { Intro, Portrait, Actions } from "@/components/Portfolio";
import {
  identity as me,
  markets,
  studies,
  growth,
  number,
  admissions,
  hiringResult,
} from "../portfolio";
import { meta, Schema, host, person } from "../seo";
import Link from "next/link";

export const metadata = meta(
  "/about",
  "Professional background & approach",
  "How Dipendra Bhatta combines engineering and marketing, with results from international search, admissions campaigns and student leadership.",
);
const [, from, to] = studies["zegal-seo"].comparisons[0];

export default function Page() {
  return (
    <div className="wrap">
      <Schema
        items={[
          {
            "@type": "ProfilePage",
            url: host + "/about",
            mainEntity: { "@id": person },
          },
        ]}
      />
      <div className="hero">
        <div>
          <Intro label="About" title="I’m Dipendra Bhatta.">
            I’m a {me.role} based in Kathmandu, Nepal. Over {me.years} in
            marketing, I’ve worked on international search, paid campaigns and
            creative production. I’m especially interested in what happens
            between someone finding a page and deciding to act.
          </Intro>
          <Actions />
        </div>
        <Portrait />
      </div>
      <section>
        <h2>From engineering to marketing</h2>
        <div className="profile-pair">
          <div>
            <p>
              I got interested in marketing while studying computer science in
              Roorkee. I was helping run the college’s social accounts, and
              campus events gave me plenty to post about. What kept me
              interested was trying to understand why students shared one post
              and scrolled past another.
            </p>
            <p>
              Search was where my two interests came together. I could trace a
              slow page back to a technical problem. Figuring out why someone
              left a perfectly fast page meant reading their search query again
              and asking what they had expected to find.
            </p>
            <p>
              That curiosity took me into an MBA in Marketing. Today, before I
              choose a channel or write a brief, I ask what decision someone is
              trying to make. On an admissions campaign, for example, I want to
              know whether a student could find the right program and ask a
              question after watching a video.
            </p>
            <Link href="/experience">Explore my career timeline →</Link>
          </div>
          <aside className="profile-panel">
            <h3>Education & languages</h3>
            <p>
              <b>MBA in Marketing</b>
              <br />
              Tribhuvan University, Kathmandu · {me.mba}
            </p>
            <p>
              <b>B.Tech in Computer Science Engineering</b>
              <br />
              College of Engineering Roorkee, India · 2022
            </p>
            <p>
              Fluent in English, Nepali and Hindi. Chinese proficiency at HSK 2.
            </p>
          </aside>
        </div>
      </section>
      <section>
        <h2>How I measure my work</h2>
        <div className="columns profile-proof">
          <article>
            <span className="label">International SEO</span>
            <h3>{growth(from, to)}% organic traffic growth</h3>
            <p>
              I worked on technical audits and keyword research across{" "}
              {markets.slice(0, -1).join(", ")} and {markets.at(-1)}. Monthly
              organic visitors grew from {number(from)} to {number(to)} during
              my time on the team.
            </p>
            <Link href="/projects/zegal-seo">Compare search results →</Link>
          </article>
          <article>
            <span className="label">Performance marketing</span>
            <h3>What counts as a lead?</h3>
            <p>
              The admissions campaign I managed recorded {admissions.total}.
              That figure includes {admissions.form}. I reported calls
              separately because a caller could also have submitted a form.
            </p>
            <Link href="/projects/bernhardt-college">
              Review campaign costs →
            </Link>
          </article>
          <article>
            <span className="label">Recruitment marketing</span>
            <h3>From inquiry to hire</h3>
            <p>
              I tracked recruitment leads separately from property inquiries.{" "}
              {hiringResult}
            </p>
            <Link href="/projects/lalpurja-nepal">
              See recruitment results →
            </Link>
          </article>
        </div>
      </section>
      <section className="profile-pair">
        <div>
          <h2>Recognition & study abroad</h2>
          <p>
            I received an NPR 900,000 entrepreneurship grant and two fully
            funded scholarships in China. I spent four weeks studying in Beijing
            and ten days in Nanchang on a Chinese Bridge cultural immersion
            program that included a CCTV feature.
          </p>
          <Link href="/achievements">Awards and certifications →</Link>
        </div>
        <div>
          <h2>Teaching & writing</h2>
          <p>
            I coordinated 24 student volunteers across six departments for a
            video magazine. I also co-designed five entrepreneurship workshops
            with Nepali and Dutch students and mentored 137+ students. I write
            about how people make buying decisions, how brands set prices and
            how marketers use new creative tools.
          </p>
          <Link href="/insights">Read my articles →</Link>
        </div>
      </section>
    </div>
  );
}
