import Evidence from "@/components/Evidence";
import { meta } from "../seo";
import { Intro, Actions } from "@/components/Portfolio";
import Link from "next/link";
import { studies } from "../portfolio";
export const metadata = meta(
  "/achievements",
  "Awards, scholarships & certifications",
  "UGC entrepreneurship funding, language and cultural scholarships in China, national advertising recognition and professional training.",
);
export default function Page() {
  return (
    <div className="wrap prose">
      <Intro label="Recognition" title="Awards & scholarships">
        My work in entrepreneurship and student media earned recognition in
        Nepal. Two fully funded scholarships also took me to China.
      </Intro>
      <section>
        <h2>NPR 900,000 UGC Entrepreneurship Support Grant</h2>
        <p>
          I received seed funding through the UGC Entrepreneurship Support
          Program under NEHEP.
        </p>
        <Evidence slug="ugc" label="UGC grant letter" />
      </section>
      <section>
        <h2>International scholarships</h2>
        <h3>Beijing International Chinese Language Teacher Scholarship</h3>
        <p>A fully funded four-week academic program in Beijing, China.</p>
        <Evidence slug="beijing" label="Beijing scholarship photographs" />
        <h3>Chinese Bridge Culture Experience Scholarship</h3>
        <p>
          A fully funded ten-day cultural immersion at East China University of
          Technology in Nanchang, including a CCTV feature.
        </p>
        <Evidence slug="chinese-bridge" label="Chinese Bridge photographs" />
      </section>
      <section>
        <h2>{studies["somtu-vmag"].results[0]}</h2>
        <p>
          I led SOMTU VMAG’s entry as part of my work reviving the university
          video magazine.
        </p>
        <Link href="/projects/somtu-vmag">
          Read the leadership case study →
        </Link>
        <Evidence
          slug="national-ads"
          label="National Ads Competition recognition"
        />
      </section>
      <section>
        <h2>Certifications & training</h2>
        <ul>
          <li>Inbound Marketing · HubSpot Academy</li>
          <li>Fundamentals of Digital Marketing · Google Digital Garage</li>
          <li>Responsive Web Design · freeCodeCamp</li>
          <li>Excel Training and Canva Designing · Skill Lab</li>
        </ul>
        <Evidence slug="certifications" label="Professional certificates" />
        <Actions />
      </section>
    </div>
  );
}
