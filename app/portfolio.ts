export const identity = {
  name: "Dipendra Bhatta",
  role: "Data-Driven Digital Marketing Specialist",
  years: "4+ years",
  mba: "July 2026",
  email: "akashbhatta014@gmail.com",
  resume: "/Dipendra_Bhatta_Data_Driven_Digital_Marketing_Resume.pdf",
  portrait: encodeURI("/Black-suited portrait cutout.png"),
  profiles: {
    LinkedIn: "https://www.linkedin.com/in/dipendra-bhatta-/",
    Medium: "https://medium.com/@dipendrabhattadigitalmarketing",
    Instagram: "https://www.instagram.com/dipendrabhattaofficial/",
    GitHub: "https://github.com/virtual-king",
  },
};
export const totals = { inquiries: "1,000+", backlinks: "6,730+" } as const;
const recruitment = { leads: 172, hires: 100 };
const conversion = ((100 * recruitment.hires) / recruitment.leads).toFixed(1);
export const hiringResult =
  recruitment.leads +
  " recruitment leads resulted in " +
  recruitment.hires +
  " successful hires, a lead-to-hire conversion rate of approximately " +
  conversion +
  "%.";
export const admissions = {
  total: "80 total leads at a blended cost of US$1.01 per lead over two months",
  form: "51 tracked Meta form leads at US$0.96 per lead in July 2026",
  calls: "76 calls at US$0.42 per call",
  sms: "SMS outreach to 859 students",
  audit:
    "I identified and prioritized 27 website issues and presented coded redesign mockups to management.",
  infrastructure:
    "Separately, I completed the infrastructure migration, improved email deliverability and coordinated MIDAS EMIS integration.",
};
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
      "I led international SEO for Zegal’s legal document library across " +
      markets.slice(0, -1).join(", ") +
      " and " +
      markets.at(-1) +
      ".",
    challenge:
      "A single English-language page can attract visitors from several countries even when the document they need depends on local law.",
    research:
      "I mapped competitors and keyword clusters by market, looked for gaps in document coverage and audited crawlability and Core Web Vitals.",
    strategy:
      "I separated technical work that could benefit the whole site from editorial decisions that required a market-specific brief.",
    work: [
      "Reviewed crawl reports alongside Lighthouse and PageSpeed Insights diagnostics to prioritize technical fixes.",
      "Mapped keywords to legal document types and compared competing pages in each country. I worked with international colleagues to decide which pages needed local examples or revised copy.",
      "Planned backlink acquisition alongside on-page optimization, tracked referring links and Domain Rating, and maintained Google Business Profile listings.",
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
      "I managed admissions marketing across Meta, organic social media and SMS. I compared Facebook and Instagram performance by format and shifted production toward Reels.",
    challenge:
      "The college needed to understand which content attracted attention and what it cost to turn that attention into an admissions inquiry.",
    research:
      "I reviewed the first two reporting periods to compare Reels with single images and multi-photo posts. I also audited the college website to identify where the admissions experience could improve.",
    strategy:
      "I prioritized Reels for discovery and designed a two-stage Meta campaign with a lead form for interested students. I tracked form submissions separately from video views.",
    work: [
      "Designed a two-stage Meta admissions campaign. I evaluated lead-form submissions separately from the reach of organic posts.",
      "Photographed campus events and produced content for the college’s digital magazine.",
      admissions.audit,
      admissions.infrastructure,
    ],
    tools: [
      "Meta Ads Manager",
      "Instagram Insights",
      "Facebook Insights",
      "SMS",
      "MIDAS EMIS",
    ],
    results: [
      admissions.total + ", including " + admissions.form,
      admissions.calls + " (reported separately from leads)",
      admissions.sms,
    ],
    comparisons: [
      ["Facebook views", 103848, 324870, ""],
      ["Instagram views", 9200, 70000, "+"],
    ],
    learning:
      "I compare the cost of a form submission with the overall cost per lead to see how each stage performed. Calls are a separate measure of interest, since a caller may also have submitted a form.",
    related: ["lalpurja-nepal", "somtu-digital-media"],
  },
  "changan-deepal": {
    company: "Changan Deepal",
    title: "Automotive launches and live brand activations in Nepal",
    category: "Creative",
    industry: "Electric vehicles",
    period: "Jul – Sep 2025",
    role: "Marketing Intern · MAW Vriddhi Autocorp, Kathmandu",
    logo: "deepal.jpg",
    overview:
      "I supported the S05 and S07 ICA launches and helped coordinate Flying Car promotions at the NADA Auto Show.",
    challenge:
      "The team had to explain unfamiliar technology in a short live demonstration and carry the same message into mobile promotions.",
    research:
      "I looked at how competitors introduced a vehicle through mass advertising (ATL) and how they demonstrated it in person (BTL). The practical question was which features a visitor could understand in a short demonstration.",
    strategy:
      "I used the research to inform event demonstrations, short scripts and creative concepts for the regional campaign.",
    work: [
      "Compared competing brands’ advertising and live promotions. I prepared briefs on flying cars and Unitree robots before their arrival in Nepal.",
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
      "Planned paid and organic campaigns for property listings. I ran separate recruitment promotions with application-focused copy so the team could distinguish applicants from buyers.",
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
      hiringResult,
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
      "I led SEO content strategy for a travel and tourism company. I managed writers and social publishing, then coordinated the website redesign around the questions travelers ask before making an inquiry.",
    challenge:
      "A visitor researching a destination and one ready to inquire need different levels of detail.",
    research:
      "I reviewed how blogs, articles and landing pages handled search intent and where readers could go next.",
    strategy:
      "I organized editorial work by the question each page needed to answer, connecting discovery content to relevant landing pages.",
    work: [
      "Prepared briefs for destination articles, blogs and landing pages. I reviewed each draft for search intent, clarity and consistency with the rest of the site.",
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
      "I led institutional digital media at Tribhuvan University’s School of Management and helped promote the Postgraduate Diploma in Sustainable Business Management (PGDSBM).",
    challenge:
      "The school had a Facebook audience but needed official channels for students, prospective applicants and professional partners.",
    research:
      "I reviewed existing distribution channels and identified inactive campus TV screens that could reach students between classes.",
    strategy:
      "I used Instagram for campus stories, LinkedIn for professional announcements and campus displays for timely event information.",
    work: [
      "Established official Instagram and LinkedIn accounts.",
      "Worked with the University of Barcelona, faculty and school leadership to coordinate PGDSBM launch communications for prospective students.",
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
    logo: "vmag.jpg",
    overview:
      "I brought the university video magazine back into production and moved into an advisory role in February 2026.",
    challenge:
      "The publication needed an editorial routine that could survive a change in student leadership.",
    research:
      "I reviewed the existing audience and typical video views, then looked at how an event story moved from assignment to publication.",
    strategy:
      "I organized the team around clear responsibilities for planning, event coverage, editing and publication.",
    work: [
      "Led 24 volunteers across six departments. I coordinated story assignments, creative direction, editing and publication.",
      "Directed campus event coverage and managed editorial review.",
      "Led the National Ads Competition entry. After handing daily production to the next team, I stayed on to advise the coordinators on editorial planning and team responsibilities.",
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
    title: "Entrepreneurship Mentoring and Pre-Incubation Program",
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
      "Used research on gaps between coursework and industry expectations to design team building and design thinking exercises. Students started by agreeing on a customer problem.",
      "Coached teams on idea validation, including how to choose a sample, collect feedback and decide whether the evidence supported their original assumption.",
      "Helped students turn findings into an execution plan and practice explaining the evidence behind their business pitch.",
    ],
    tools: ["Design thinking", "Sampling", "Idea validation", "Pitch review"],
    results: ["137+ students mentored across five workshops"],
    learning:
      "A useful pitch review starts with who the team spoke to. Discussing the sample often reveals more about an idea than polishing a slide.",
    related: ["somtu-vmag", "coer"],
  },
  coer: {
    company: "College of Engineering Roorkee",
    title: "Institutional Social Media Growth and Education Marketing",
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
      "Planned event promotions and coordinated social media coverage for campus events featuring celebrity guests. My role focused on digital promotion and coverage.",
      "Established COER University’s Facebook and Instagram channels. I managed publishing for the college and university and tracked the two audiences separately.",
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
  if (id === "bernhardt-college") return admissions.total;
  if (id === "lalpurja-nepal") return conversion + "% lead-to-hire conversion";
  const s: Study = studies[id];
  if (!s.comparisons) return s.results[0];
  const [name, start, end] = s.comparisons[0];
  return "+" + growth(start, end) + "% · " + name;
}
export const capabilities: [string, string, Id][] = [
  [
    "International and Technical SEO",
    "At Zegal, I grouped keywords by market and compared competing legal pages. I used crawl reports and Core Web Vitals to prioritize technical work.",
    "zegal-seo",
  ],
  [
    "Performance Marketing and Lead Generation",
    "My two-stage admissions campaign generated " +
      admissions.total +
      ", including " +
      admissions.form +
      ". I tracked calls separately: " +
      admissions.calls +
      ". I also coordinated " +
      admissions.sms +
      ".",
    "bernhardt-college",
  ],
  [
    "Marketing Analytics and Reporting",
    "I tracked applications separately from property inquiries at Lalpurja. " +
      hiringResult,
    "lalpurja-nepal",
  ],
  [
    "Content Strategy and Editorial Management",
    "I briefed travel writers on search intent, edited destination content and connected articles to the pages travelers needed before making an inquiry.",
    "happy-mountain",
  ],
  [
    "Brand Activation and Integrated Marketing",
    "I turned vehicle research into demonstration briefs and coordinated photoshoots, SMS and WhatsApp promotions around Deepal’s launches.",
    "changan-deepal",
  ],
  [
    "Marketing Technology and CRM",
    admissions.audit + " " + admissions.infrastructure,
    "bernhardt-college",
  ],
  [
    "AI-Assisted Marketing and Automation",
    "For Deepal, I used AI to draft visual concepts from campaign research. I review generated options against the product brief before sharing them with the production team.",
    "changan-deepal",
  ],
  [
    "Team Leadership and Project Management",
    "At SOMTU VMAG, I coordinated volunteer assignments from event coverage through editing and publication, then handed daily operations to the next team.",
    "somtu-vmag",
  ],
];
