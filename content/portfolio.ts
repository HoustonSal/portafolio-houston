/**
 * Portfolio content.
 * Personal information, experience, the degree, and certificates come from
 * Houston's resume and certificate files. Hobbies are the interests he listed.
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
  focus: "Full stack" | "Frontend" | "Backend" | "Leadership";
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
  category: "Cloud" | "Interface" | "Backend" | "Security" | "Delivery" | "Data";
  credentialId?: string;
  url?: string;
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
  details: string[];
  image: string;
  imageAlt: string;
  imageRatio?: string;
};

export const profile = {
  name: "Houston Salgado",
  role: "Senior Front End Developer",
  location: "Guadalajara, Jalisco, México",
  timezone: "America/Mexico_City",
  email: "houstonsistemas@gmail.com",
  phone: "(+52) 332 292 5218",
  availability: "Remote",
  headline: "I build scalable web applications and enterprise e-commerce platforms.",
  lede:
    "Senior frontend engineer with 9+ years delivering web applications, now expanding into full-stack work with Angular, React, TypeScript, Node.js, and Next.js.",
  portrait: "/images/portrait.jpg",
  portraitAlt:
    "Houston Salgado standing in the snow, holding a snowboard, with goggles on and a snow-covered mountain behind him",
  homePhoto: "/images/home.jpg",
  homePhotoAlt:
    "Houston Salgado standing in the snow at night, holding a trekking pole, with trees and a bright moon behind him",
  now: "Studying full-stack development with Next.js 15 and Redux Toolkit, plus cybersecurity and AI risk fundamentals for IT work.",
  languages: ["Spanish (C2)", "English (C1)"],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/houston-salgado/" },
    { label: "GitHub", href: "https://github.com/HoustonSal" },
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
    description: "Computer Engineering at ITESO",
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
  { label: "Focus", value: "Frontend, expanding into full stack" },
  { label: "Availability", value: profile.availability },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "Angular",
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux / Redux Toolkit",
      "NgRx & RxJS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "Java Sprint Boot"],
  },
  {
    title: "Tooling",
    items: ["Git", "Docker", "AWS (EC2, S3)", "Jest", "JUnit"],
  },
];

export const about = [
  "I am a senior frontend engineer with more than nine years delivering scalable web applications and enterprise e-commerce platforms. I am expanding that work into full-stack development.",
  "My day-to-day stack is Angular, React, TypeScript, and JavaScript, with hands-on Node.js, Express, Next.js, Redux, Tailwind CSS, Docker, and AWS fundamentals.",
  "I have led development initiatives that cut load times and error rates, and I build reusable architectures that help a team move from build through release.",
];

export const experience: Experience[] = [
  {
    slug: "tata-consultancy-services",
    role: "Senior Front End Developer",
    company: "Tata Consultancy Services",
    location: "Guadalajara, Jalisco, Mexico (Remote)",
    start: "Jul 2022",
    end: "Present",
    focus: "Frontend",
    summary:
      "Built and tuned the Publications experience on the core application, including a contingency feature used in a 2025 production incident.",
    story: [
      "At Tata Consultancy Services I work as a senior front end developer, remote from Guadalajara. The role is centered on the Publications area of a core application.",
      "The work mixes new pages, shared Angular and React components, and REST integrations, with a steady focus on load time and production errors.",
    ],
    highlights: [
      "Built the Publications page from the ground up on top of the core application, cutting data load time from 6s to 3s.",
      "Reduced reported errors by 25% and shaved an additional 2s off site load time through component reuse, dead-code removal, and lazy loading.",
      "Developed a contingency feature with the Publications team that was activated during a critical 2025 incident and performed reliably in production.",
      "Developed reusable Angular and React components and shared libraries, improving team productivity and reducing development time.",
      "Integrated complex RESTful APIs, keeping data flow seamless and application performance in check.",
    ],
    stack: ["Angular", "React", "REST"],
    image: "/images/northwind.svg",
    imageAlt: "Geometric illustration of overlapping product panels",
  },
  {
    slug: "ordering-technical-project-manager",
    role: "Technical Project Manager",
    company: "Ordering",
    location: "Guadalajara, Jalisco, Mexico (Remote)",
    start: "Jan 2020",
    end: "Jul 2022",
    focus: "Leadership",
    summary:
      "Led e-commerce launches for Burger King, P.F. Chang's, Starbucks, and Archie's across Colombia, Chile, and Argentina.",
    story: [
      "At Ordering I moved from feature work into technical project management, still remote from Guadalajara.",
      "The job was cross-functional delivery: customer-facing products, a call-center product, and mobile apps, carried from launch into the maintenance clients kept requesting.",
    ],
    highlights: [
      "Led production launch of e-commerce platforms for Burger King, P.F. Chang's, Starbucks, and Archie's across Colombia, Chile, and Argentina.",
      "Contributed to a 10% sales increase by launching a new call-center product built with the Ordering team.",
      "Directed development of customer-facing and internal delivery mobile apps across multiple markets.",
      "Managed cross-functional delivery with GitHub, React, Angular, Asana, and Agile/Scrum from launch through ongoing maintenance.",
    ],
    stack: ["React", "Angular", "GitHub", "Asana", "Agile/Scrum"],
    image: "/images/harbor.svg",
    imageAlt: "Illustration of a commercial building beside banded water",
  },
  {
    slug: "ordering-front-end-developer",
    role: "Front End Developer",
    company: "Ordering",
    location: "Guadalajara, Jalisco, Mexico",
    start: "Apr 2017",
    end: "Jan 2020",
    focus: "Frontend",
    summary:
      "Delivered Angular features and UI updates for international clients, with reusable components kept in Git.",
    story: [
      "This was my first role at Ordering, on site in Guadalajara, before the project-management chapter.",
      "The work was client-facing Angular: custom features, interface updates, and components other people could reuse.",
    ],
    highlights: [
      "Delivered Angular-based custom features and UI updates for international clients.",
      "Implemented reusable UI components and maintained code quality using Git.",
    ],
    stack: ["Angular", "Git"],
    image: "/images/lumen.svg",
    imageAlt: "Illustration of signal arcs over a dark field",
  },
];

export const certificates: Certificate[] = [
  {
    slug: "become-a-product-manager",
    title: "Become a Product Manager | Learn the Skills & Get the Job",
    issuer: "Udemy",
    year: "Oct 9, 2026",
    category: "Delivery",
    credentialId: "UC-67f7c101-9cb7-4bcb-ae0c-af6d07b92014",
    url: "https://ude.my/UC-67f7c101-9cb7-4bcb-ae0c-af6d07b92014",
    summary:
      "Certificate of completion, 13 hours. Instructors: Cole Mercer and Evan Kimbrell.",
    skills: ["Product management"],
    image: "/images/seal-delivery.svg",
    imageAlt: "Delivery seal for the product management certificate",
  },
  {
    slug: "graphql-with-react",
    title: "GraphQL with React: The Complete Developers Guide",
    issuer: "Udemy",
    year: "Sep 30, 2026",
    category: "Interface",
    credentialId: "UC-654baf85-b1c6-47a6-a3dc-aca01f456411",
    url: "https://ude.my/UC-654baf85-b1c6-47a6-a3dc-aca01f456411",
    summary: "Certificate of completion, 13 hours. Instructor: Stephen Grider.",
    skills: ["GraphQL", "React"],
    image: "/images/seal-interface.svg",
    imageAlt: "Interface seal for the GraphQL with React certificate",
  },
  {
    slug: "fullstack-java-spring-react",
    title: "Full-Stack Java Developer Course with Spring Boot 4 & React",
    issuer: "Udemy",
    year: "Sep 24, 2026",
    category: "Backend",
    credentialId: "UC-4b2ccea9-5bc1-4cdf-8a0d-87018af3a094",
    url: "https://ude.my/UC-4b2ccea9-5bc1-4cdf-8a0d-87018af3a094",
    summary:
      "Certificate of completion, 20 hours. Instructor: Ramesh Fadatare (Java Guides).",
    skills: ["Java", "Spring Boot", "React"],
    image: "/images/seal-data.svg",
    imageAlt: "Seal for the full-stack Java certificate",
  },
  {
    slug: "csharp-basics",
    title: "C# Basics for Beginners: Learn C# Fundamentals by Coding",
    issuer: "Udemy",
    year: "Sep 18, 2026",
    category: "Backend",
    credentialId: "UC-199c586e-3ff0-408c-9170-f795b3b32720",
    url: "https://ude.my/UC-199c586e-3ff0-408c-9170-f795b3b32720",
    summary: "Certificate of completion, 5.5 hours. Instructor: Mosh Hamedani.",
    skills: ["C#"],
    image: "/images/seal-data.svg",
    imageAlt: "Seal for the C# fundamentals certificate",
  },
  {
    slug: "apache-kafka-beginners",
    title: "Apache Kafka Series - Learn Apache Kafka for Beginners v3",
    issuer: "Udemy",
    year: "Sep 14, 2026",
    category: "Data",
    credentialId: "UC-dffbf677-34a6-4b98-baa9-a92cc6323fc1",
    url: "https://ude.my/UC-dffbf677-34a6-4b98-baa9-a92cc6323fc1",
    summary:
      "Certificate of completion, 8.5 hours. Instructors: Stephane Maarek and Conduktor Kafkademy.",
    skills: ["Apache Kafka"],
    image: "/images/seal-data.svg",
    imageAlt: "Data seal for the Apache Kafka certificate",
  },
  {
    slug: "aws-cloud-practitioner-clf-c02",
    title: "Ultimate AWS Certified Cloud Practitioner CLF-C02 2026",
    issuer: "Udemy",
    year: "Sep 9, 2026",
    category: "Cloud",
    credentialId: "UC-662c6c76-5c18-47a3-8527-7277a591b5dd",
    url: "https://ude.my/UC-662c6c76-5c18-47a3-8527-7277a591b5dd",
    summary: "Certificate of completion, 14.5 hours. Instructor: Stephane Maarek.",
    skills: ["AWS", "Cloud Practitioner", "CLF-C02"],
    image: "/images/seal-cloud.svg",
    imageAlt: "Cloud seal for the AWS Cloud Practitioner certificate",
  },
  {
    slug: "node-js-advanced-concepts",
    title: "Node JS: Advanced Concepts",
    issuer: "Udemy",
    year: "Sep 2, 2026",
    category: "Backend",
    credentialId: "UC-4ea9bfff-8562-4e22-887c-f05101f36056",
    url: "https://ude.my/UC-4ea9bfff-8562-4e22-887c-f05101f36056",
    summary: "Certificate of completion, 16 hours. Instructor: Stephen Grider.",
    skills: ["Node.js"],
    image: "/images/seal-data.svg",
    imageAlt: "Seal for the Node.js advanced concepts certificate",
  },
  {
    slug: "react-hooks",
    title: "React Hooks Tutorial - Master React Hooks Development",
    issuer: "Udemy",
    year: "Aug 24, 2026",
    category: "Interface",
    credentialId: "UC-0204d92e-fd9b-4b86-afd4-fac818b92b15",
    url: "https://ude.my/UC-0204d92e-fd9b-4b86-afd4-fac818b92b15",
    summary: "Certificate of completion, 18.5 hours. Instructor: David Joseph Katz.",
    skills: ["React", "Hooks"],
    image: "/images/seal-interface.svg",
    imageAlt: "Interface seal for the React Hooks certificate",
  },
  {
    slug: "node-with-react-fullstack",
    title: "Node with React: Fullstack Web Development",
    issuer: "Udemy",
    year: "Aug 7, 2026",
    category: "Interface",
    credentialId: "UC-5bb43a16-fb08-460e-9428-452b43aee5bf",
    url: "https://ude.my/UC-5bb43a16-fb08-460e-9428-452b43aee5bf",
    summary: "Certificate of completion, 25.5 hours. Instructor: Stephen Grider.",
    skills: ["Node.js", "React"],
    image: "/certificates/node-react-fullstack.jpg",
    imageAlt: "Udemy certificate for Node with React fullstack web development",
  },
  {
    slug: "java-oop-2026",
    title: "Java OOP: Object Oriented Programming with Exercises - 2026",
    issuer: "Udemy",
    year: "May 27, 2026",
    category: "Backend",
    credentialId: "UC-602602aa-2d44-4ef6-8d4c-e4c4ac0bf253",
    url: "https://ude.my/UC-602602aa-2d44-4ef6-8d4c-e4c4ac0bf253",
    summary:
      "Certificate of completion, 3.5 hours. Instructors: Andrii Partola, ITER Academy. Reference number 0004.",
    skills: ["Java", "Object-oriented programming"],
    image: "/certificates/java-oop.jpg",
    imageAlt: "Udemy certificate for Java object-oriented programming",
  },
  {
    slug: "application-security-fundamentals",
    title: "Application Security Fundamentals for the Absolute Beginners",
    issuer: "Udemy",
    year: "May 25, 2026",
    category: "Security",
    credentialId: "UC-40d7491a-56fb-4ece-abbc-06d9c823a175",
    url: "https://ude.my/UC-40d7491a-56fb-4ece-abbc-06d9c823a175",
    summary:
      "Certificate of completion, 6 hours. Instructors: A Security Guru and Raghu The Security Expert.",
    skills: ["Application security"],
    image: "/certificates/application-security.jpg",
    imageAlt: "Udemy certificate for application security fundamentals",
  },
  {
    slug: "cybersecurity-ai-risk",
    title: "Cybersecurity & AI Risk Management for IT Professionals",
    issuer: "Udemy",
    year: "May 25, 2026",
    category: "Security",
    credentialId: "UC-6dd150ec-88e5-461f-bdd2-774d7f1548e5",
    url: "https://ude.my/UC-6dd150ec-88e5-461f-bdd2-774d7f1548e5",
    summary:
      "Certificate of completion, 7.5 hours. Instructor: Alexander Oni. The course handbook covers risk identification, assessment, and treatment, including mitigation, avoidance, transference, and acceptance, plus vulnerability management and third-party cyber risk.",
    skills: ["Cybersecurity", "AI risk", "Risk management"],
    image: "/certificates/cyber-ai-risk.jpg",
    imageAlt: "Udemy certificate for cybersecurity and AI risk management",
  },
  {
    slug: "tcs-cyber-security-assessment",
    title: "CLP - Cyber Security - Generic - Assessment Only - E0 Mar 2026",
    issuer: "Tata Consultancy Services",
    year: "May 25, 2026",
    category: "Security",
    credentialId: "2458986",
    summary:
      "Self-paced assessment completed by Houston Salgado Duran. Final assessment score 24 of 25 (96%), grade A, status Pass. The report lists a course duration of 1,095 days.",
    skills: ["Cyber security", "Assessment"],
    image: "/images/seal-cloud.svg",
    imageAlt: "Seal for the TCS cyber security assessment",
  },
  {
    slug: "ultimate-redux-toolkit-2026",
    title: "The Ultimate Redux Course 2026 - [LATEST Redux-toolkit]",
    issuer: "Udemy",
    year: "May 19, 2026",
    category: "Interface",
    credentialId: "UC-62de0597-1d06-4ae5-9190-38eb7251ffd8",
    url: "https://ude.my/UC-62de0597-1d06-4ae5-9190-38eb7251ffd8",
    summary: "Certificate of completion, 4 hours. Instructor: Code Bless You.",
    skills: ["Redux", "Redux Toolkit"],
    image: "/certificates/redux-toolkit.jpg",
    imageAlt: "Udemy certificate for the Ultimate Redux course",
  },
  {
    slug: "build-with-gemini",
    title: "Build with Gemini",
    issuer: "Google Cloud",
    year: "Skill badge",
    category: "Cloud",
    summary:
      "Google Cloud skill badge in artificial intelligence, intermediate level. The badge image does not show an issue date or credential number.",
    skills: ["Gemini", "Artificial intelligence"],
    image: "/certificates/build-with-gemini.png",
    imageAlt: "Google Cloud Build with Gemini skill badge, intermediate",
  },
];

export const education = {
  degree: "Bachelor of Science",
  field: "Computer Engineering",
  school: "Instituto Tecnológico de Estudios Superiores de Occidente",
  campus: "Guadalajara, Jalisco, México",
  start: "Aug 2013",
  end: "Dec 2017",
  range: "2013–2017",
  summary:
    "Bachelor of Science in Computer Engineering from Instituto Tecnológico de Estudios Superiores de Occidente (ITESO) in Guadalajara.",
  story: [
    "I completed a Bachelor of Science in Computer Engineering at ITESO, in Guadalajara, from August 2013 through December 2017.",
  ],
  image: "/images/campus.jpg",
  imageAlt: "Illustration of a low campus building, lawn, and tree",
};

export const hobbies: Hobby[] = [
  {
    slug: "travel-and-culture",
    title: "Travel & Culture",
    cadence: "Countries, cities, cuisines",
    summary:
      "I love traveling and discovering different countries, cities, cultures, traditions, and cuisines.",
    details: [
      "I've been fortunate to visit the United States, Chile, Peru, and Argentina.",
      "I've explored more than 13 states in Mexico.",
    ],
    image: "/images/hobby-travel.jpg",
    imageAlt: "Illustration of a sun over hills and a winding path",
  },
  {
    slug: "outdoors",
    title: "Outdoors",
    cadence: "Beach and hiking",
    summary: "Beach lover and hiking enthusiast.",
    details: [],
    image: "/images/hobby-outdoors.jpg",
    imageAlt: "Illustration of a shoreline, a wave, and a trail over a hill",
  },
  {
    slug: "gaming-and-entertainment",
    title: "Gaming & Entertainment",
    cadence: "PC, film, anime, Pokémon",
    summary: "PC gamer, and a fan of movies, series, Marvel, anime, and Pokémon.",
    details: [
      "PC gamer.",
      "Movie and TV series fan.",
      "Marvel fan (Team Iron Man).",
      "Anime fan.",
      "Pokémon trainer.",
    ],
    image: "/images/hobby-gaming.jpg",
    imageAlt: "A backlit keyboard, headphones, and game controllers on a desk",
  },
  {
    slug: "food-and-coffee",
    title: "Food & Coffee",
    cadence: "New dishes and coffee",
    summary: "Always up for trying new foods and desserts, and a coffee lover.",
    details: [],
    image: "/images/hobby-food.jpg",
    imageAlt: "Bowls of fried food, meatballs in sauce, and calamari on a restaurant table",
    imageRatio: "3 / 4",
  },
  {
    slug: "sports",
    title: "Sports",
    cadence: "Chivas, Chiefs, Lakers, Dodgers",
    summary: "Passionate sports fan.",
    details: [
      "Soccer: Chivas",
      "NFL: Kansas City Chiefs",
      "NBA: Los Angeles Lakers",
      "MLB: Los Angeles Dodgers",
    ],
    image: "/images/hobby-sports.jpg",
    imageAlt: "Illustration of a ball on a simple field",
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
