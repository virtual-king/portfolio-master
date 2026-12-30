export const identity = {
  name: "Dipendra Bhatta",
  role: "Data-Driven Digital Marketing Specialist",
  years: "4+ years",
  mba: "July 2026",
  email: "akashbhatta014@gmail.com",
  resume: "/Dipendra_Bhatta_Resume.pdf",
  profiles: {
    LinkedIn: "https://www.linkedin.com/in/dipendra-bhatta-/",
    Medium: "https://medium.com/@dipendrabhattadigitalmarketing",
    Instagram: "https://www.instagram.com/dipendrabhattaofficial/",
    GitHub: "https://github.com/virtual-king",
  },
};
export const totals = { inquiries: "1,000+", backlinks: "6,730+" } as const;
export const markets = [
  "Hong Kong",
  "Singapore",
  "United Kingdom",
  "Australia",
  "New Zealand",
];
export type Study = {
  company: string;
  title: string;
  category: string;
  industry: string;
  period: string;
  role: string;
  logo: string;
  overview: string;
  challenge: string;
  research: string;
  strategy: string;
  work: string[];
  tools: string[];
  results: string[];
  learning: string;
  comparisons?: [string, number, number, string][];
  related: string[];
};
export const studies = {
  "zegal-seo": {
    company: "Zegal",
    title: "International SEO across five markets",
    category: "Search",
    industry: "Legal technology",
    period: "Jan 2022 – Feb 2024",
    role: "SEO Executive · Remote, Hong Kong",
    logo: "zegal.png",
    overview:
      "I led search optimization across five markets, working with international colleagues to match legal content to local search intent.",
    challenge:
      "A single English-language page can attract visitors from several countries even when the document they need depends on local law.",
    research:
      "I mapped competitors and keyword clusters by market, looked for gaps in document coverage and audited crawlability and Core Web Vitals.",
    strategy:
      "I separated technical work that could benefit the whole site from editorial decisions that required a market-specific brief.",
    work: [
      "Reviewed crawl reports alongside Lighthouse and PageSpeed Insights diagnostics to prioritize technical fixes.",
      "Grouped queries by intent and compared competing pages before agreeing on content priorities with international colleagues.",
      "Built links to improve discovery and managed Google Business Profile listings.",
    ],
    tools: [
      "Ahrefs",
      "Semrush",
      "Google Search Console",
      "Screaming Frog",
      "Lighthouse",
      "PageSpeed Insights",
    ],
    results: [totals.backlinks + " backlinks acquired"],
    comparisons: [
      ["Monthly organic visitors", 13000, 18900, ""],
      ["Organic keywords", 28000, 32400, ""],
      ["Site health", 80, 99, "%"],
      ["Domain Rating", 54, 60, ""],
    ],
    learning:
      "A higher keyword count can hide weak coverage in a specific country. I review traffic alongside the queries and pages that changed in each market.",
    related: ["happy-mountain", "lalpurja-nepal"],
  },
  "bernhardt-college": {
    company: "Kathmandu BernHardt College",
    title: "From Reels to admissions inquiries",
    category: "Performance",
    industry: "Higher education in Nepal",
    period: "May – Sep 2026",
    role: "Digital Media & EMIS Officer · Part-time",
    logo: "bernhardt.png",
    overview:
      "I managed organic content, paid admissions campaigns and coordination between the marketing and website teams.",
    challenge:
      "The college needed to understand which content attracted attention and what it cost to turn that attention into an admissions inquiry.",
    research:
      "I compared Facebook and Instagram formats across the first two reporting periods. Reels stood out against single images and multi-photo posts. A separate website audit identified 27 issues.",
    strategy:
      "I prioritized Reels for discovery and designed a two-stage Meta campaign with a lead form for interested students. I tracked form submissions separately from video views.",
    work: [
      "Photographed campus events, produced digital magazine content and shifted the social calendar toward short video.",
      "Managed US$794.71 in Meta spend from June 30 to September 22 and ran SMS outreach to 859 students. The July form campaign represents only part of that spend.",
      "Coordinated MIDAS EMIS integration and technical work on DNS, server configuration and email deliverability.",
      "Coded redesign mockups and presented recommendations to leadership. The mockups were proposals. The audit count records issues identified, with no confirmed total for fixes.",
    ],
    tools: [
      "Meta Ads Manager",
      "Instagram Insights",
      "Facebook Insights",
      "SMS",
      "MIDAS EMIS",
    ],
    results: [
      "51 tracked Meta leads at US$0.96 per lead · July 2026 lead form only",
    ],
    comparisons: [
      ["Facebook views", 103848, 324870, ""],
      ["Instagram views", 9200, 70000, "+"],
    ],
    learning:
      "Campaign cost per lead needs a matching spend window and conversion definition. Dividing the whole admissions budget by the July form count would misstate the cost.",
    related: ["lalpurja-nepal", "somtu-digital-media"],
  },
  "changan-deepal": {
    company: "Changan Deepal",
    title: "Automotive launches and live brand activations in Nepal",
    category: "Creative",
    industry: "Electric vehicles",
    period: "Jul – Sep 2025",
    role: "Marketing Intern · MAW Vriddhi Autocorp, Kathmandu",
    logo: "changan.jpg",
    overview:
      "I supported the S05 and S07 ICA launches and helped coordinate Flying Car promotions at the NADA Auto Show.",
    challenge:
      "The team had to explain unfamiliar technology in a short live demonstration and carry the same message into mobile promotions.",
    research:
      "I prepared research briefs on flying cars and Unitree robots before their arrival in Nepal and compared competitors’ mass media (ATL) and direct activation (BTL) campaigns.",
    strategy:
      "I used the research to inform event demonstrations, short scripts and creative concepts for the regional campaign.",
    work: [
      "Supported launch logistics at Soaltee Hotel and coordinated NADA demonstrations, including interactive robot and robotic dog showcases.",
      "Worked with photographer Anjil Maskey on production coordination. Shoots featured Shristi Shrestha, Durgesh Thapa, Sabita Karki and Muna Gauchan. I helped align vendors, talent and creative direction.",
      "Developed AI-assisted visual concepts, taglines and scripts. Prepared WhatsApp promotions and monitored national SMS delivery.",
    ],
    tools: [
      "Competitive analysis",
      "Production briefs",
      "SMS reporting",
      "WhatsApp",
    ],
    results: [
      "80,000+ national SMS recipients · 83% delivery",
      "10,000+ visitors at the NADA Auto Show",
    ],
    learning:
      "A visitor can ask follow-up questions during a demonstration. A message has to make the next step clear in a single reading. I adapt the same product idea to each setting.",
    related: ["somtu-vmag", "coer"],
  },
  "lalpurja-nepal": {
    company: "Lalpurja Nepal",
    title: "Real estate marketing for buyers and applicants",
    category: "Performance",
    industry: "Real estate in Nepal",
    period: "Apr – Dec 2024",
    role: "Digital Marketing Manager · Part-time",
    logo: "lalpurja.png",
    overview:
      "I managed paid and organic campaigns, local search and the content operation for Lalpurja Nepal and Sanjay Nepal’s personal brand.",
    challenge:
      "Property buyers and job applicants arrived through overlapping channels. A single lead total would obscure how each campaign performed.",
    research:
      "I separated inquiries about listings from hiring outcomes and reviewed local discovery through Google Business Profile.",
    strategy:
      "I gave listings, recruitment posts and executive content separate editorial priorities and calls to action.",
    work: [
      "Planned property campaigns across paid social and organic posts.",
      "Led four content writers and coordinated scripts, presenters and video editors through production.",
      "Managed local SEO, Google Business Profile and the social calendar for both the company and Sanjay Nepal.",
    ],
    tools: [
      "Meta Ads",
      "Google Business Profile",
      "Local SEO",
      "Editorial calendars",
    ],
    results: [
      totals.inquiries + " property inquiries across 16 properties",
      "172 successful hires supported by separate recruitment campaigns",
      "40%+ increase in engagement and reach",
    ],
    learning:
      "I keep inquiries, applications and successful hires in different reporting columns. Each one represents a different decision and needs its own follow-up.",
    related: ["bernhardt-college", "zegal-seo"],
  },
  "happy-mountain": {
    company: "Happy Mountain Nepal",
    title: "An editorial plan for a website redesign",
    category: "Search",
    industry: "Travel and tourism",
    period: "Apr 2024 – May 2025",
    role: "Content & Social Media Strategist · Part-time",
    logo: "happymountain.jpeg",
    overview:
      "I directed writers, managed social channels and led the redesign of the website’s structure, design and content.",
    challenge:
      "A visitor researching a destination and one ready to inquire need different levels of detail.",
    research:
      "I reviewed how blogs, articles and landing pages handled search intent and where readers could go next.",
    strategy:
      "I organized editorial work by the question each page needed to answer, connecting discovery content to relevant landing pages.",
    work: [
      "Briefed writers on topics and reviewed drafts for search intent, clarity and consistent voice.",
      "Adapted topics for social channels and coordinated the publishing calendar.",
      "Reworked page structure and copy alongside the visual redesign to make inquiry paths easier to follow.",
    ],
    tools: [
      "On-page SEO",
      "Editorial review",
      "Content mapping",
      "Social publishing",
    ],
    results: [
      "Website redesign covering navigation, page structure and copy",
      "Three editorial formats managed across the site",
    ],
    learning:
      "I ask writers to identify the reader’s next question before drafting a page. It makes navigation decisions part of the brief.",
    related: ["zegal-seo", "lalpurja-nepal"],
  },

  "somtu-digital-media": {
    company: "SOMTU",
    title: "Building official channels for a business school",
    category: "Creative",
    industry: "Higher education",
    period: "2024 – 2026",
    role: "Digital Media Lead · School of Management, Tribhuvan University",
    logo: "somtu.png",
    overview:
      "I expanded the school’s digital presence and supported the launch of the Postgraduate Diploma in Sustainable Business Management.",
    challenge:
      "The school had a Facebook audience but needed official channels for students, prospective applicants and professional partners.",
    research:
      "I reviewed existing distribution channels and identified inactive campus TV screens that could reach students between classes.",
    strategy:
      "I used Instagram for campus stories, LinkedIn for professional announcements and campus displays for timely event information.",
    work: [
      "Established official Instagram and LinkedIn accounts.",
      "Coordinated program launch communications with the University of Barcelona, professors and executive stakeholders.",
      "Designed institutional promotions and turned unused TV screens into a campus media channel.",
    ],
    tools: ["Instagram", "LinkedIn", "Facebook", "Campus displays"],
    results: ["Two official social channels launched"],
    comparisons: [["Facebook followers", 10000, 12000, ""]],
    learning:
      "An existing screen in a busy hallway can serve students who never see a social post. I start channel planning by looking at where the audience already spends time.",
    related: ["somtu-vmag", "bernhardt-college"],
  },
  "somtu-vmag": {
    company: "SOMTU VMAG",
    title: "Reviving a student video magazine",
    category: "Leadership",
    industry: "Student media",
    period: "Dec 2024 – Present",
    role: "Coordinator & Advisor · Voluntary",
    logo: "vmag2.jpg",
    overview:
      "I brought the university video magazine back into production and moved into an advisory role in February 2026.",
    challenge:
      "The publication needed an editorial routine that could survive a change in student leadership.",
    research:
      "I reviewed the existing audience and typical video views, then looked at how an event story moved from assignment to publication.",
    strategy:
      "I organized the team around clear responsibilities for planning, event coverage, editing and publication.",
    work: [
      "Led 24 members across six departments and coordinated creative direction and production handoffs.",
      "Directed campus event coverage and managed editorial review.",
      "Led the National Ads Competition entry and transitioned day-to-day coordination to the next team.",
    ],
    tools: ["Editorial planning", "Video production", "Social analytics"],
    results: ["Top 25 · National Ads Competition"],
    comparisons: [
      ["Organic followers in two months", 136, 640, ""],
      ["Video views within 24 hours", 150, 5500, "+"],
    ],
    learning:
      "The most useful handoff was a repeatable editorial process. A new coordinator needs to know who can approve a story and when the editor needs the footage.",
    related: ["somtu-digital-media", "sums-nepal"],
  },
  "sums-nepal": {
    company: "SUMS Nepal",
    title: "From a startup idea to a first pitch",
    category: "Leadership",
    industry: "Entrepreneurship education",
    period: "Sep – Dec 2024",
    role: "Mentor & Facilitator · Pre-incubation internship",
    logo: "sums.jpg",
    overview:
      "I co-designed a pre-incubation program with Nepali and Dutch students for participants from SOMTU, St. Xavier’s College and Texas International College.",
    challenge:
      "Students needed practice testing an assumption before committing to a business idea.",
    research:
      "I researched gaps between academic coursework and industry expectations, including practical research and pitching skills.",
    strategy:
      "We sequenced workshops so teams could move from identifying a problem to collecting evidence, executing an idea and presenting it.",
    work: [
      "Facilitated team building and design thinking exercises.",
      "Guided teams through idea validation, sampling and data collection.",
      "Mentored students through execution and helped them turn their findings into business pitches.",
    ],
    tools: ["Design thinking", "Sampling", "Idea validation", "Pitch review"],
    results: ["137+ students mentored across five workshops"],
    learning:
      "A useful pitch review starts with who the team spoke to. Discussing the sample often reveals more about an idea than polishing a slide.",
    related: ["somtu-vmag", "coer"],
  },
  coer: {
    company: "College of Engineering Roorkee",
    title: "Growing college and university social channels",
    category: "Creative",
    industry: "Higher education in India",
    period: "Oct 2021 – Jan 2024",
    role: "Social Media Strategist · Self-employed",
    logo: "coer.jpg",
    overview:
      "I managed the college’s social media and established digital channels for COER University in Roorkee, India.",
    challenge:
      "The college had an existing audience. The university needed a distinct presence with its own following.",
    research:
      "I tracked the accounts separately and compared growth on Facebook and Instagram during the college campaign.",
    strategy:
      "I used campus events and high-profile guest appearances as opportunities to connect prospective students with campus life.",
    work: [
      "Planned event promotions and coordinated social coverage around guest appearances.",
      "Built the university’s channels from launch and managed publishing for both institutions.",
    ],
    tools: ["Facebook", "Instagram", "Event promotion", "Audience reporting"],
    results: [
      "60%+ college follower growth in six months",
      "College audience reached 15,000+ on Facebook and 4,100+ on Instagram",
      "University audience reached 17,000 on Facebook and 7,000 on Instagram",
    ],
    learning:
      "Separate reporting for each institution keeps a successful launch from masking changes in an established audience.",
    related: ["somtu-digital-media", "changan-deepal"],
  },
} satisfies Record<string, Study>;
export type Id = keyof typeof studies;
export const ids = Object.keys(studies) as Id[];
export const timeline: Id[] = [
  "bernhardt-college",
  "somtu-vmag",
  "changan-deepal",
  "somtu-digital-media",
  "happy-mountain",
  "sums-nepal",
  "lalpurja-nepal",
  "zegal-seo",
  "coer",
];
export const number = (n: number) => n.toLocaleString("en-US");
export const growth = (start: number, end: number) =>
  Math.round((end / start - 1) * 100);
export function highlight(id: Id) {
  const s: Study = studies[id];
  if (!s.comparisons) return s.results[0];
  const [name, start, end] = s.comparisons[0];
  return "+" + growth(start, end) + "% · " + name;
}
export const capabilities: [string, string, Id][] = [
  [
    "Performance marketing & lead generation",
    "Plan paid campaigns around a defined conversion and calculate cost per lead for the same reporting period.",
    "bernhardt-college",
  ],
  [
    "International & technical SEO",
    "Group keywords by country, audit crawlability and review Core Web Vitals before setting editorial priorities.",
    "zegal-seo",
  ],
  [
    "Marketing analytics & reporting",
    "Separate property inquiries from recruitment outcomes so teams can follow up with the right audience.",
    "lalpurja-nepal",
  ],
  [
    "Content strategy & brand development",
    "Turn audience questions into briefs for writers and review the path from a blog post to an inquiry.",
    "happy-mountain",
  ],
  [
    "Marketing technology & automation",
    "Coordinate student information systems, SMS outreach and email delivery checks with technical teams.",
    "bernhardt-college",
  ],
  [
    "AI-assisted marketing workflows",
    "Use research and scripts to develop visual concepts for campaign shoots. Other creative work includes promotional flyers and short videos made with Veo 3.",
    "changan-deepal",
  ],
  [
    "Creative direction & experiential marketing",
    "Translate product research into scripts, photoshoot briefs and live demonstrations.",
    "changan-deepal",
  ],
  [
    "Team leadership & stakeholder management",
    "Coordinate event coverage and editorial handoffs across student production teams.",
    "somtu-vmag",
  ],
  [
    "Website optimization & user experience",
    "Review navigation and content together, then redesign the route from discovery to an inquiry.",
    "happy-mountain",
  ],
];
