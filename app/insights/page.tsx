import { Intro, Actions } from "@/components/Portfolio";
import { identity as me } from "../portfolio";
import { meta } from "../seo";
import Link from "next/link";
export const metadata = meta(
  "/insights",
  "Marketing insights & field notes",
  "Dipendra Bhatta’s articles on consumer behavior, pricing and generative AI, alongside practical notes on international SEO and campaign analytics.",
);
export default function Page() {
  return (
    <div className="wrap prose">
      <Intro label="Field notes" title="Marketing insights">
        By {me.name}. I write about how people choose brands, how new technology
        changes creative work and how to measure the results.
      </Intro>
      <section>
        <h2>Selected articles on Medium</h2>
        <article>
          <h3>
            <a
              href={
                me.profiles.Medium +
                "/the-jethalal-effect-menswear-influence-aa8cf845fcbf"
              }
            >
              The Jethalal Effect: How a TV Character Built India’s Most
              Unlikely Menswear Influence (Without a Single Ad)
            </a>
          </h3>
          <time dateTime="2026-04-28">April 28, 2026</time>
          <p>
            What happens when viewers start asking for a character’s shirts by
            name? I look at how familiarity, repetition and a distinctive
            wardrobe influence what people buy.
          </p>
        </article>
        <article>
          <h3>
            <a
              href={
                me.profiles.Medium +
                "/why-is-everyone-going-crazy-over-a-banana-4fd6b2644c40"
              }
            >
              Why is Everyone Going Crazy Over a Banana?
            </a>
          </h3>
          <time dateTime="2025-09-05">September 5, 2025</time>
          <p>
            I examine how people sharing and remixing images helped an AI tool
            called Nano Banana attract attention, and what that means for
            product marketing.
          </p>
        </article>
        <article>
          <h3>
            <a
              href={
                me.profiles.Medium +
                "/from-resistance-to-acceptance-marketing-insights-from-nestle-japan-strategy-90a6e79b227c"
              }
            >
              From Resistance to Acceptance: Marketing Insights from Nestlé’s
              Japan Strategy
            </a>
          </h3>
          <time dateTime="2025-09-01">September 1, 2025</time>
          <p>
            I explore how cultural habits shape demand and why introducing a
            product in a new market can require years of building familiarity.
          </p>
        </article>
        <article>
          <h3>
            <a
              href={
                me.profiles.Medium +
                "/marlboro-friday-case-study-how-a-bold-price-cut-shook-the-market-2e1012c18f18"
              }
            >
              Marlboro Friday: The Case Study of a Bold Pricing Gamble That
              Shook the Market
            </a>
          </h3>
          <time dateTime="2025-08-15">August 15, 2025</time>
          <p>
            A price cut can defend market share while changing what customers
            think a brand is worth. I examine that trade-off through a historic
            pricing decision.
          </p>
        </article>
        <a href={me.profiles.Medium}>All my writing on Medium ↗</a>
      </section>
      <section id="markets">
        <h2>International SEO: Which market actually grew?</h2>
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

        <Actions />
      </section>
    </div>
  );
}
