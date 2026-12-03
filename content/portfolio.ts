/**
 * Sample portfolio content.
 * Replace the copy and point `image` fields at your own files in /public/images.
 */

export type NavItem = {
  index: string;
  href: string;
  label: string;
  description: string;
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Fact = {
  label: string;
  value: string;
};

export type Experience = {
  slug: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  focus: "Full stack" | "Frontend" | "Backend";
  summary: string;
  story: string[];
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
};

export type Certificate = {
  slug: string;
  title: string;
  issuer: string;
  year: string;
  category: "Cloud" | "Interface" | "Delivery" | "Data";
  credentialId: string;
  summary: string;
  skills: string[];
  image: string;
  imageAlt: string;
};

export type Hobby = {
  slug: string;
  title: string;
  cadence: string;
  summary: string;
  story: string[];
  image: string;
  imageAlt: string;
};

export const profile = {
  name: "Houston",
  role: "Full-Stack Developer",
  location: "Mazatlán, Sinaloa",
  timezone: "America/Mazatlan",
  email: "houston@example.com",
  phone: "+52 669 000 0000",
  availability: "Open to full-time roles and selected freelance work",
  headline: "I ship the interface, the API, and the data underneath.",
  lede:
    "Sample introduction for a full-stack developer who likes small teams, calm interfaces, and services that stay understandable after the launch week. Swap this paragraph when your own story is ready.",
  portrait: "/images/portrait.svg",
  portraitAlt: "Sample illustrated portrait of a developer beside a sunlit window",
  now: "Sample status: untangling a billing service and sketching a quieter admin UI.",
  languages: ["English", "Spanish"],
  links: [
    { label: "GitHub", href: "https://github.com/example" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/example" },
  ],
};

export const navigation: NavItem[] = [
  {
    index: "00",
    href: "/",
    label: "Home",
    description: "A short map of the portfolio",
  },
  {
    index: "01",
    href: "/personal",
    label: "Personal",
    description: "Bio, skills, and how to get in touch",
  },
  {
    index: "02",
    href: "/experience",
    label: "Experience",
    description: "Roles, stacks, and what shipped",
  },
  {
    index: "03",
    href: "/certificates",
    label: "Certificates",
    description: "Courses and credentials",
  },
  {
    index: "04",
    href: "/education",
    label: "Bachelor's degree",
    description: "University years, coursework, and thesis",
  },
  {
    index: "05",
    href: "/hobbies",
    label: "Hobbies",
    description: "What happens away from the editor",
  },
];

export const facts: Fact[] = [
  { label: "Based in", value: profile.location },
  { label: "Email", value: profile.email },
  { label: "Phone", value: profile.phone },
  { label: "Languages", value: profile.languages.join(" · ") },
  { label: "Focus", value: "Product engineering across the stack" },
  { label: "Availability", value: profile.availability },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Interface",
    items: ["TypeScript", "React", "Next.js", "CSS", "Accessibility"],
  },
  {
    title: "Services",
    items: ["Node.js", "REST", "GraphQL", "Auth", "Background jobs"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "Redis", "Prisma", "SQL modeling"],
  },
  {
    title: "Practice",
    items: ["Testing", "CI", "Code review", "Observability"],
  },
];

export const about = [
  "This is placeholder biography copy. It sketches a developer who started in backend services, moved closer to the interface, and now prefers owning a feature from the schema to the last empty state.",
  "The second paragraph is also sample text. Use it for the kind of work you want next: product teams, platforms, or the specific industries you care about. Keep the voice in the first person so the rest of the site stays consistent.",
  "A third short paragraph can hold something a résumé usually misses. A city, a way of working, or the kind of teammate you are in a review. Replace all three blocks together.",
];

export const experience: Experience[] = [
  {
    slug: "northwind-labs",
    role: "Senior Full-Stack Developer",
    company: "Northwind Labs",
    location: "Remote · Mazatlán",
    start: "2023",
    end: "Present",
    focus: "Full stack",
    summary:
      "Sample role leading billing and account features for a multi-tenant product used by small finance teams.",
    story: [
      "Northwind is a fictional company in this portfolio. The work described here is a stand-in for a senior full-stack role: a billing domain, an admin UI, and the operational glue between them.",
      "The sample outcome is a calmer upgrade path for customers and fewer late-night pages when invoices fail. Replace the story with the real product, your scope, and the result you can stand behind.",
    ],
    highlights: [
      "Designed a subscription model that finance and engineering could both read.",
      "Rebuilt the invoice screen so failed payments explained the next step.",
      "Added tracing around the payment webhook so on-call could see the failing hop.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis"],
    image: "/images/northwind.svg",
    imageAlt: "Sample geometric illustration of overlapping product panels",
  },
  {
    slug: "harbor-and-co",
    role: "Full-Stack Developer",
    company: "Harbor & Co.",
    location: "Guadalajara, Mexico",
    start: "2021",
    end: "2023",
    focus: "Full stack",
    summary:
      "Sample commerce role across a storefront, an inventory API, and the nightly jobs that kept both honest.",
    story: [
      "Harbor & Co. is placeholder retail. Picture a catalog that had outgrown a spreadsheet and a checkout that needed a clearer contract with the warehouse.",
      "Use this page to show a feature you owned end to end. The dummy highlights talk about stock accuracy and a faster product page. Swap in your numbers if you have them.",
    ],
    highlights: [
      "Cut a class of oversell bugs by giving inventory one source of truth.",
      "Shipped a product page that stayed responsive on a slow market connection.",
      "Documented the order state machine so support stopped guessing.",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "REST"],
    image: "/images/harbor.svg",
    imageAlt: "Sample illustration of a warehouse block beside banded water",
  },
  {
    slug: "lumenstack",
    role: "Frontend Engineer",
    company: "Lumenstack",
    location: "Mexico City, Mexico",
    start: "2019",
    end: "2021",
    focus: "Frontend",
    summary:
      "Sample interface role on a design system and the customer dashboard that consumed it.",
    story: [
      "Lumenstack stands in for a product company with a growing component kit. The sample work is about making screens consistent without freezing the design.",
      "Replace this with the real surface you worked on. Mention the constraints: legacy CSS, a tight release, or a team that was still forming its taste.",
    ],
    highlights: [
      "Published a component set with written usage notes, not only a gallery.",
      "Rebuilt dashboard filters so keyboard users could complete the same task.",
      "Paired with design on empty, loading, and error states before the happy path.",
    ],
    stack: ["React", "TypeScript", "CSS", "Storybook"],
    image: "/images/lumen.svg",
    imageAlt: "Sample illustration of signal arcs over a dark field",
  },
  {
    slug: "civic-byte",
    role: "Junior Backend Developer",
    company: "Civic Byte",
    location: "Culiacán, Mexico",
    start: "2017",
    end: "2019",
    focus: "Backend",
    summary:
      "Sample first role building internal tools for a municipal services pilot.",
    story: [
      "Civic Byte is fictional. The point of this entry is a junior backend chapter: APIs, a queue, and the first time production data disagreed with the spec.",
      "When you rewrite it, keep one concrete lesson. Early roles read better when they show judgment, not a list of every library on the machine.",
    ],
    highlights: [
      "Shipped an intake API for requests that used to arrive as email attachments.",
      "Added a retry policy for a flaky upstream lookup.",
      "Wrote the first runbook the on-call rotation actually used.",
    ],
    stack: ["Node.js", "PostgreSQL", "REST", "Docker"],
    image: "/images/civic.svg",
    imageAlt: "Sample illustration of a colonnade over a civic grid",
  },
];

export const certificates: Certificate[] = [
  {
    slug: "aws-developer-associate",
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    year: "2024",
    category: "Cloud",
    credentialId: "AWS-SAMPLE-2048",
    summary:
      "Sample cloud credential. Replace the title, issuer, year, and id with the certificate you actually hold.",
    skills: ["Lambda", "API Gateway", "IAM", "DynamoDB", "CloudWatch"],
    image: "/images/seal-cloud.svg",
    imageAlt: "Sample cloud seal in copper and forest green",
  },
  {
    slug: "meta-frontend",
    title: "Meta Front-End Developer Certificate",
    issuer: "Meta",
    year: "2023",
    category: "Interface",
    credentialId: "META-SAMPLE-1180",
    summary:
      "Sample interface program covering React, responsive layout, and a capstone that is still dummy text.",
    skills: ["React", "HTML", "CSS", "UI state", "Version control"],
    image: "/images/seal-interface.svg",
    imageAlt: "Sample interface seal made of stacked frames",
  },
  {
    slug: "psm-i",
    title: "Professional Scrum Master I",
    issuer: "Scrum.org",
    year: "2022",
    category: "Delivery",
    credentialId: "PSM-SAMPLE-7741",
    summary:
      "Sample delivery credential. Use this slot for a process, leadership, or collaboration certificate.",
    skills: ["Sprint planning", "Facilitation", "Backlog clarity"],
    image: "/images/seal-delivery.svg",
    imageAlt: "Sample delivery seal with a ring of short marks",
  },
  {
    slug: "google-data-analytics",
    title: "Google Data Analytics Certificate",
    issuer: "Google",
    year: "2021",
    category: "Data",
    credentialId: "GOOGLE-SAMPLE-3360",
    summary:
      "Sample data program. Point this at a real course if you want the certificates page to show analysis work.",
    skills: ["Spreadsheets", "SQL", "Visualization", "Cleaning data"],
    image: "/images/seal-data.svg",
    imageAlt: "Sample data seal with a small bar chart",
  },
];

export const education = {
  degree: "Bachelor of Science",
  field: "Computer Science",
  school: "Costa Verde University",
  campus: "Culiacán, Sinaloa",
  start: "2013",
  end: "2017",
  gpa: "3.7 / 4.0",
  thesis:
    "A quieter queue: scheduling background jobs for small service teams.",
  thesisNote:
    "Sample thesis title. Replace it with your real project, or remove the block if you would rather highlight coursework.",
  summary:
    "Placeholder university entry. Costa Verde University is fictional, standing in for a bachelor's degree in computer science. Change the school, the years, and the courses to match your record.",
  story: [
    "The degree page is a single story rather than a list of schools. It is the right shape for one bachelor's program: where it was, what you studied, and the project that closed it.",
    "Use the paragraphs for context a transcript cannot carry. A lab you liked, a professor who pushed you toward systems, or the summer you first shipped software for someone else.",
  ],
  coursework: [
    "Algorithms and data structures",
    "Databases",
    "Operating systems",
    "Computer networks",
    "Human-computer interaction",
    "Software engineering",
  ],
  image: "/images/campus.svg",
  imageAlt: "Sample illustration of a low campus building, lawn, and tree",
};

export const hobbies: Hobby[] = [
  {
    slug: "malecon-runs",
    title: "Malecón runs",
    cadence: "Three mornings a week",
    summary:
      "Sample hobby. Easy kilometers along the water before the city gets loud.",
    story: [
      "This is placeholder text about running the malecón. Keep a hobby page short: what you do, how often, and why it still belongs in a work portfolio.",
      "A second paragraph can name a small ritual. Here, it is the same stretch of sea wall and a playlist that does not change very often.",
    ],
    image: "/images/hobby-trail.svg",
    imageAlt: "Sample illustration of hills, a path, and a low sun",
  },
  {
    slug: "film-photography",
    title: "Film photography",
    cadence: "A roll every few weeks",
    summary:
      "Sample hobby. Slow cameras, late scans, and frames you cannot check on the spot.",
    story: [
      "Swap this for the camera you actually carry. The dummy version is about waiting for the lab and liking the constraint.",
      "If you want the page to feel personal, name a neighborhood you photograph and leave the gear list short.",
    ],
    image: "/images/hobby-film.svg",
    imageAlt: "Sample illustration of a camera body and a strip of film",
  },
  {
    slug: "weeknight-cooking",
    title: "Weeknight cooking",
    cadence: "Most evenings",
    summary:
      "Sample hobby. One pan, a short list of ingredients, dinner that does not become a project.",
    story: [
      "Placeholder cooking note. Use it for a cuisine, a weekend market, or the dish you make when you do not want to think.",
      "The second paragraph is optional color. A favorite salsa, a stubborn rice method, or the person you cook for.",
    ],
    image: "/images/hobby-kitchen.svg",
    imageAlt: "Sample illustration of a pan, a board, and rising steam",
  },
  {
    slug: "guitar",
    title: "Guitar",
    cadence: "Evenings, quietly",
    summary:
      "Sample hobby. Songs learned slowly, mostly for the room they are played in.",
    story: [
      "This entry is a stand-in for music. Replace it with the instrument, the choir, or the records you would rather talk about.",
      "Keep the claim modest unless you perform. A portfolio hobby reads well when it sounds practiced, not advertised.",
    ],
    image: "/images/hobby-strings.svg",
    imageAlt: "Sample illustration of a guitar body and long strings",
  },
];

export function findBySlug<T extends { slug: string }>(items: T[], slug: string) {
  return items.find((item) => item.slug === slug);
}

export function neighbors<T extends { slug: string }>(items: T[], slug: string) {
  const index = items.findIndex((item) => item.slug === slug);
  if (index === -1) {
    return { previous: undefined, next: undefined };
  }
  return {
    previous: index > 0 ? items[index - 1] : undefined,
    next: index < items.length - 1 ? items[index + 1] : undefined,
  };
}
