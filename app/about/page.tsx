import { Intro, Portrait, Actions } from "@/components/Portfolio";
import { identity as me, markets, studies } from "../portfolio";
import { meta, Schema, host, person } from "../seo";
import Link from "next/link";
export const metadata = meta(
  "/about",
  "Professional background & approach",
  "Meet Dipendra Bhatta, a computer science engineer and marketing MBA working across search, creative production and performance marketing in Nepal.",
);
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
        <Intro label="About" title="I’m Dipendra Bhatta.">
          I’m a {me.role} based in Kathmandu, Nepal, with {me.years} of
          experience. I earned a B.Tech in Computer Science Engineering in India
          and completed my MBA in Marketing at Tribhuvan University in {me.mba}.
        </Intro>
        <Portrait />
      </div>
      <div className="prose">
        <section>
          <h2>How did I move from engineering to marketing?</h2>
          <p>
            While studying Computer Science Engineering at the College of
            Engineering Roorkee, I managed social channels around campus events.
            I could see when a post picked up followers. I wanted to understand
            what made someone come back after the event.
          </p>
          <p>
            In technical SEO I could use both parts of that experience. I could
            inspect what prevented a page from loading well and study what
            prompted someone to search for it.
          </p>
        </section>
        <section>
          <h2>Where have I worked?</h2>
          <p>
            At Zegal I worked remotely with international colleagues across five
            search markets — {markets.join(", ")}. The same phrase can carry
            different legal implications from one market to another. That
            changed how I brief writers.
          </p>
          <Link href="/projects/zegal-seo">
            Explore international SEO results →
          </Link>
        </section>
        <section>
          <h2>How do I combine data and creative work?</h2>
          <p>
            At BernHardt, reviewing views by format helped me decide where to
            put production time. At Deepal, I had to turn research about flying
            cars into something a visitor could understand in a few minutes at
            an auto show.
          </p>
          <p>
            My starting point is the decision someone needs to make. Then I
            choose a measure that reflects it. For Lalpurja, one useful outcome
            was {studies["lalpurja-nepal"].results[0]}.
          </p>
        </section>
        <section>
          <h2>What have I learned from leading teams?</h2>
          <p>
            I led 24 volunteers across six departments at SOMTU’s video magazine
            and mentored entrepreneurship students at SUMS Nepal. Both taught me
            to leave room in a brief for someone else to improve the idea. I
            want to keep working with international teams where I can stay close
            to both analysis and production.
          </p>
          <Link href="/experience">Read my career timeline →</Link>
        </section>
        <section>
          <h2>Which languages do I speak?</h2>
          <p>
            I speak English, Nepali and Hindi fluently. My Chinese proficiency
            is HSK 2. Two fully funded scholarships took me to Beijing for
            language study and Nanchang for a Chinese Bridge cultural immersion
            program.
          </p>
          <Link href="/achievements">
            View scholarships, awards and certifications →
          </Link>
          <Actions />
        </section>
      </div>
    </div>
  );
}
