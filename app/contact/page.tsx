import { Intro } from "@/components/Portfolio";
import Form from "./Form";
import { identity as me } from "../portfolio";
import { meta } from "../seo";
export const metadata = meta(
  "/contact",
  "Contact Dipendra for marketing roles & collaborations",
  "Reach Dipendra Bhatta in Kathmandu by email, phone or LinkedIn for opportunities in Nepal, international remote roles and professional collaborations.",
);
export default function Page() {
  return (
    <div className="wrap">
      <Intro label="Contact" title="Career opportunities">
        I welcome inquiries from recruiters, hiring managers and potential
        collaborators. For an open role, please share the job description,
        location or remote arrangements, and what you’d like the new hire to
        accomplish.
      </Intro>
      <section className="contact">
        <div>
          <h2>Contact details</h2>
          <p>
            <a href={"mailto:" + me.email}>{me.email}</a>
          </p>
          <p>
            <a href="tel:+9779840358945">+977 9840358945</a>
          </p>
          <p>
            <a href="https://www.google.com/maps/place/Kathmandu/@27.7172453,85.3239605,12z/">
              Kathmandu, Nepal ↗
            </a>
          </p>
          <p>
            <a href={me.profiles.LinkedIn}>Connect on LinkedIn ↗</a>
          </p>
          <a href={me.resume} download>
            Download résumé ↓
          </a>
        </div>
        <Form />
      </section>
    </div>
  );
}
