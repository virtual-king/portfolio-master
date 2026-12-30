import Image from "next/image";
import { Intro, Skills, Actions } from "@/components/Portfolio";
import { meta } from "../seo";
export const metadata = meta(
  "/skills",
  "Digital marketing skills & international SEO",
  "How Dipendra Bhatta applies analytics, international SEO, paid social, AI-assisted creative production and editorial leadership to real projects.",
);
const tools = [
  ["Google Analytics 4", "/images/tools/analytics.google.com.svg"],
  ["Google Search Console", "/images/tools/search.google.com.png"],
  ["Ahrefs", "/images/tools/ahrefs.com.png"],
  ["Semrush", "/images/tools/semrush.com.png"],
  ["Screaming Frog", "/images/tools/screamingfrog.co.uk.png"],
  ["PageSpeed Insights", "/images/tools/pagespeed.web.dev.png"],
  ["Google Ads", "/images/tools/ads.google.com.png"],
  ["Meta Ads Manager", "/images/tools/meta.com.png"],
  ["HubSpot", "/images/tools/hubspot.com.png"],
  ["Mailchimp", "/images/tools/mailchimp.com.png"],
  ["Canva", "/images/tools/canva.com.png"],
  ["WordPress", "/images/tools/wordpress.org.png"],
  ["Vercel", "/images/tools/vercel.com.png"],
  ["ChatGPT", "/images/tools/chatgpt.com.png"],
  ["Excel", "/images/tools/excel.cloud.microsoft.png"],
  ["Copilot", "/images/tools/copilot.microsoft.com.png"],
];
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
        <h2>Tools & platforms</h2>
        <div className="tool-grid">
          {tools.map(([name, src]) => (
            <div className="tool" key={name}>
              <span>
                <Image alt="" src={src} width={32} height={32} unoptimized />
              </span>
              {name}
            </div>
          ))}
        </div>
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
