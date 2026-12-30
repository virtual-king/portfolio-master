import { identity as me, ids } from "./portfolio";
import type { Metadata } from "next";
export const host = "https://www.dipendrabhatta.com";
export const person = host + "/#person";
export const routes = {
  "/": "Home",
  "/projects": "Case studies",
  "/about": "About",
  "/experience": "Experience",
  "/skills": "Skills",
  "/achievements": "Recognition",
  "/insights": "Insights",
  "/contact": "Contact",
};
export function meta(
  path: string,
  label: string,
  description: string,
  image = "/images/dipendra.png",
): Metadata {
  const title = label + " | " + me.name;
  return {
    title,
    description,
    alternates: { canonical: host + path },
    openGraph: {
      title,
      description,
      url: host + path,
      images: [{ url: host + image, alt: label }],
      siteName: me.name,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [host + image],
    },
  };
}
export function Schema({ items }: { items: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": items,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export const entities = [
  {
    "@type": "Person",
    "@id": person,
    name: me.name,
    url: host + "/",
    jobTitle: me.role,
    image: host + "/images/dipendra.png",
    sameAs: Object.values(me.profiles),
    alumniOf: ["Tribhuvan University", "College of Engineering Roorkee"].map(
      (name) => ({ "@type": "CollegeOrUniversity", name }),
    ),
    knowsAbout: [
      "International SEO",
      "Performance marketing",
      "Content strategy",
    ],
  },
  {
    "@type": "WebSite",
    "@id": host + "/#website",
    name: me.name,
    url: host + "/",
    publisher: { "@id": person },
  },
];
export const paths = [
  ...Object.keys(routes),
  ...ids.map((id) => "/projects/" + id),
];
