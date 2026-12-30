import { Intro, Portrait, Actions } from "@/components/Portfolio";
import {
  identity as me,
  markets,
  studies,
  growth,
  number,
  admissions,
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
              While studying Computer Science Engineering in Roorkee, India, I
              managed social media for campus events. A guest appearance could
              bring a surge of new followers. The harder question was what would
              bring those people back the following week.
            </p>
            <p>
              That question followed me into search marketing. My engineering
              background helped me diagnose why a page loaded slowly. Studying
              marketing helped me ask whether the page actually answered the
              visitor’s question.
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
              I led technical audits and keyword research across{" "}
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
              My admissions campaign generated {admissions.total}. That figure
              includes {admissions.form}. I reported calls separately because a
              caller could also have submitted a form.
            </p>
            <Link href="/projects/bernhardt-college">
              Review campaign costs →
            </Link>
          </article>
          <article>
            <span className="label">Leadership</span>
            <h3>24 volunteers across six departments</h3>
            <p>
              I led a student video magazine, from assigning stories to
              reviewing edits. In February 2026, I handed daily production to
              the next team and moved into an advisory role.
            </p>
            <Link href="/projects/somtu-vmag">See the team’s work →</Link>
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
            I co-designed five entrepreneurship workshops with Nepali and Dutch
            students and mentored 137+ students. I also write about how people
            make buying decisions, how brands set prices and how marketers use
            new creative tools.
          </p>
          <Link href="/insights">Read my articles →</Link>
        </div>
      </section>
    </div>
  );
}
