import Image from "next/image";
import articles from "./articles.json";
import { Intro, Actions } from "@/components/Portfolio";
import { identity as me } from "../portfolio";
import { meta } from "../seo";
import Link from "next/link";
export const metadata = meta(
  "/insights",
  "Marketing insights & field notes",
  "Dipendra Bhatta’s articles on consumer behavior, pricing and generative AI, alongside practical notes on international SEO and campaign analytics.",
);
const formatDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
export default function Page() {
  return (
    <div className="wrap">
      <Intro label="Writing" title="Marketing insights">
        By {me.name}. I write about how people choose brands, how new technology
        changes creative work and how to measure the results.
      </Intro>
      <section aria-labelledby="medium-heading">
        <div className="row heading">
          <h2 id="medium-heading">Articles on Medium</h2>
          <a href={me.profiles.Medium}>View profile ↗</a>
        </div>
        <div className="stories">
          {articles.map(
            ({ id, title, date, url, cover, topic, summary }, index) => (
              <article key={id}>
                <a href={url} className="story" aria-labelledby={"title-" + id}>
                  <div className="story-cover">
                    <Image
                      alt=""
                      src={cover}
                      fill
                      priority={index === 0}
                      sizes={
                        index === 0
                          ? "(max-width:740px) 90vw, 580px"
                          : "(max-width:660px) 90vw, (max-width:1020px) 44vw, 370px"
                      }
                    />
                  </div>
                  <div className="story-text">
                    <span className="label">{topic}</span>
                    <h3 id={"title-" + id}>{title}</h3>
                    <p>{summary}</p>
                    <div className="story-info">
                      {date && (
                        <time dateTime={date}>
                          {formatDate.format(new Date(date))}
                        </time>
                      )}
                      <span className="more">Read on Medium ↗</span>
                    </div>
                  </div>
                </a>
              </article>
            ),
          )}
        </div>
      </section>
      <section>
        <h2>Field notes</h2>
        <div className="columns field-notes">
          <article id="markets">
            <h3>International SEO: Which market actually grew?</h3>
            <p>
              When a site serves several countries, I start with a country and a
              landing page. I compare the searches that led people there with
              the jurisdiction the page covers. Traffic can climb while the
              share of visitors reaching a useful document falls.
            </p>
            <p>
              For a legal template, I would check whether a search from
              Singapore lands on the Singapore version. That one check tells me
              whether to investigate content, internal links or technical
              indexing first.
            </p>
            <Link href="/projects/zegal-seo">
              See Zegal’s before-and-after data →
            </Link>
          </article>
          <article>
            <h3>What belongs in cost per lead?</h3>
            <p>
              Before dividing spend by submissions, I write down the form,
              campaign and dates. A college might run a video campaign and an
              admissions form at the same time. Adding both budgets to the form
              report changes the question from what a submission cost to what
              the entire program spent per submission.
            </p>
            <Link href="/projects/bernhardt-college">
              See the July campaign →
            </Link>
          </article>
          <article>
            <h3>How does a brand make a product feel tangible?</h3>
            <p>
              A luxury campaign can show a feature through a small decision in a
              shot. Where does the passenger look? What can the driver reach? I
              use those questions to move a brief from a list of features to a
              story a viewer can picture joining.
            </p>
            <Link href="/projects/changan-deepal#gallery">
              Browse the campaign gallery →
            </Link>
          </article>
        </div>
        <Actions />
      </section>
    </div>
  );
}
