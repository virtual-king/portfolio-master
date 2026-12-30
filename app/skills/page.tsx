import { Intro, Skills, Actions } from "@/components/Portfolio";
import { meta } from "../seo";
export const metadata = meta(
  "/skills",
  "Digital marketing skills & international SEO",
  "How Dipendra Bhatta applies analytics, international SEO, paid social, AI-assisted creative production and editorial leadership to real projects.",
);
export default function Page() {
  return (
    <div className="wrap">
      <Intro label="Expertise" title="Marketing skills">
        Each capability links to a project where I applied it.
      </Intro>
      <section>
        <h2>Skills in practice</h2>
        <Skills />
      </section>
      <section>
        <h2>Tools by task</h2>
        <p>
          <b>Search and measurement</b> · Google Analytics 4, Google Search
          Console, Ahrefs, Semrush, Screaming Frog, Ubersuggest, Lighthouse,
          PageSpeed Insights and Excel.
        </p>
        <p>
          <b>Campaigns and communication</b> · Meta Ads, Meta Business Suite,
          Google Ads, HubSpot and Mailchimp.
        </p>
        <p>
          <b>Publishing and production</b> · WordPress, Vercel and Canva.
        </p>
        <Actions />
      </section>
    </div>
  );
}
