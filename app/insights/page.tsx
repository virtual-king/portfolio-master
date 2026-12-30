import { Intro, Actions } from "@/components/Portfolio";
import { identity as me } from "../portfolio";
import { meta } from "../seo";
import Link from "next/link";
export const metadata = meta(
  "/insights",
  "Marketing insights & field notes",
  "Practical lessons from international search, admissions lead reporting and brand storytelling, with links to Dipendra Bhatta’s case studies and Medium profile.",
);
export default function Page() {
  return (
    <div className="wrap prose">
      <Intro label="Field notes" title="Marketing insights">
        Observations from my projects in search, performance marketing and
        creative direction. By {me.name}.
      </Intro>
      <section id="markets">
        <h2>Which market actually grew?</h2>
        <p>
          When a site serves several countries, I start with a country and a
          landing page. I compare the searches that led people there with the
          jurisdiction the page covers. Traffic can climb while the share of
          visitors reaching a useful document falls.
        </p>
        <p>
          For a legal template, I would check whether a search from Singapore
          lands on the Singapore version. That one check tells me whether to
          investigate content, internal links or technical indexing first.
        </p>
        <Link href="/projects/zegal-seo">
          See Zegal’s before-and-after data →
        </Link>
      </section>
      <section>
        <h2>What belongs in cost per lead?</h2>
        <p>
          Before dividing spend by submissions, I write down the form, campaign
          and dates. A college might run a video campaign and an admissions form
          at the same time. Adding both budgets to the form report changes the
          question from what a submission cost to what the entire program spent
          per submission.
        </p>
        <Link href="/projects/bernhardt-college">See the July campaign →</Link>
      </section>
      <section>
        <h2>How does a brand make a product feel tangible?</h2>
        <p>
          A luxury campaign can show a feature through a small decision in a
          shot. Where does the passenger look? What can the driver reach? I use
          those questions to move a brief from a list of features to a story a
          viewer can picture joining.
        </p>
        <Link href="/projects/changan-deepal#gallery">
          Browse the campaign gallery →
        </Link>
        <p>
          <a href={me.profiles.Medium}>More writing on Medium ↗</a>
        </p>
        <Actions />
      </section>
    </div>
  );
}
