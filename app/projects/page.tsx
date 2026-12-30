import { Intro, Cards } from "@/components/Portfolio";
import { meta } from "../seo";
import { ids, studies } from "../portfolio";
export const metadata = meta(
  "/projects",
  "Digital marketing portfolio & case studies",
  "Explore nine marketing projects in international search, education, automotive launches, real estate and student leadership.",
);
const categories = Array.from(new Set(ids.map((id) => studies[id].category)));
export default function Projects() {
  return (
    <div className="wrap">
      <Intro label="Portfolio" title="Case studies">
        I describe the decisions I made and the work I handled in each project.
        Traffic, audience growth and campaign results reflect the work of the
        wider team during the periods shown.
      </Intro>
      <nav className="actions" aria-label="Project categories">
        {categories.map((c) => (
          <a className="btn outline" key={c} href={"#" + c}>
            {c}
          </a>
        ))}
      </nav>
      {categories.map((c) => (
        <section id={c} key={c}>
          <h2>{c}</h2>
          <Cards list={ids.filter((id) => studies[id].category === c)} />
        </section>
      ))}
    </div>
  );
}
