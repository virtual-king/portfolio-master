import { Intro, Cards } from "@/components/Portfolio";
import { meta } from "../seo";
import { ids } from "../portfolio";
export const metadata = meta(
  "/projects",
  "Digital marketing portfolio & case studies",
  "Explore nine marketing projects in international search, education, automotive launches, real estate and student leadership.",
);
export default function Projects() {
  return (
    <div className="wrap">
      <Intro label="Portfolio" title="Case studies">
        I describe the decisions I made and the work I handled in each project.
        Traffic, audience growth and campaign results reflect the work of the
        wider team during the periods shown.
      </Intro>
      <section className="directory" aria-label="All case studies">
        <Cards list={ids} directory />
      </section>
    </div>
  );
}
