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
        I use search data, campaign reporting and audience research to guide
        editorial and budget decisions. These examples show how I apply each
        skill.
      </Intro>
      <section>
        <h2>Skills in practice</h2>
        <Skills />
      </section>
      <section>
        <h2>Tools by task</h2>
        <p>
          <b>Search and measurement</b> · I use Google Search Console and Google
          Analytics 4 to examine how visitors find a page and what they do next.
          I compare keyword coverage in Ahrefs and Semrush, then check crawl
          paths in Screaming Frog and page performance in Lighthouse.
        </p>
        <p>
          <b>Campaign reporting</b> · I use Meta Ads Manager and Google Ads to
          review spend and conversions. In Excel, I separate campaigns by
          objective and reporting period before comparing costs.
        </p>
        <p>
          <b>Publishing and production</b> · I prepare visuals in Canva,
          organize content in WordPress and use coded mockups to explain changes
          to a website.
        </p>
        <Actions />
      </section>
    </div>
  );
}
