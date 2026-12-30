import { Intro, Career, Actions } from "@/components/Portfolio";
import { timeline, identity as me } from "../portfolio";
import { meta } from "../seo";
export const metadata = meta(
  "/experience",
  "Marketing experience & education",
  "Explore Dipendra Bhatta’s roles in Nepal, India and international SEO, from student media to paid admissions campaigns.",
);
export default function Experience() {
  return (
    <div className="wrap">
      <Intro label="Professional timeline" title="Experience">
        I have {me.years} of experience in international SEO, performance
        marketing and creative production. Alongside my professional roles, I
        mentored student founders and led university media teams.
      </Intro>
      <section>
        <h2>Work and leadership</h2>
        <Career list={timeline} full />
      </section>
      <section>
        <h2>Education</h2>
        <ul>
          <li>
            MBA in Marketing · School of Management, Tribhuvan University,
            Kathmandu · February 2024 – {me.mba}
          </li>
          <li>
            B.Tech in Computer Science Engineering · College of Engineering
            Roorkee, India · 2018 – 2022
          </li>
          <li>Science · DAV College, Jawalakhel · 2017 – 2018</li>
        </ul>
        <Actions />
      </section>
    </div>
  );
}
