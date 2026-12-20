// Everything personal on the site lives in this one file.
// Edit text here; the components read from it.

export const site = {
  name: "K. Chethan Chowdhary",
  shortName: "Chethan",
  title: "Student builder · CS (AI) & UI/UX",
  tagline: "I turn ideas into working products.",
  description:
    "K. Chethan Chowdhary — B.Tech Computer Science (AI) student at Newton School of Technology, S-VYASA. Builds voice-first apps, tools that protect people, and interfaces that feel easy.",
  url: "https://chethan-portfolio-gules.vercel.app",
  city: "Bengaluru",
  timeZone: "Asia/Kolkata",
  email: "chethanchowdharykantamneni@gmail.com",
  github: "https://github.com/chethanchowdharykantamneni-design",
  linkedin: "https://www.linkedin.com/in/chethan-chowdhary-kantamneni-628191375/",
  photo: "/me/chethan.webp",
  year: 2026,
};

export const idCard = {
  college: "Newton School of Technology",
  line1: "B.Tech CS (AI)",
  line2: "Class of 2030",
};

// Statement headline: plain text and highlighted parts, in order.
export const statement: { text: string; mark?: "yellow" | "pink" | "mint" }[] = [
  { text: "I build " },
  { text: "voice-first apps", mark: "yellow" },
  { text: ", " },
  { text: "tools that protect people", mark: "pink" },
  { text: ", and " },
  { text: "interfaces that feel easy", mark: "mint" },
  { text: "." },
];

export const statementSub =
  "B.Tech student, Computer Science (AI), Newton School of Technology, Bengaluru.";

export type Illustration = "vaaniform" | "cyberlink" | "scamkavach" | "discovery";

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: number;
  summary: string;
  intro: string;
  does: string[];
  madeWith: string[];
  role?: string;
  github?: string;
  live?: string;
  note?: string;
  tape: string;
  mark: string;
  art: Illustration;
};

export const projects: Project[] = [
  {
    slug: "vaaniform",
    name: "VaaniForm",
    kind: "Hackathon",
    year: 2026,
    summary: "Fill forms by speaking, in your own language.",
    intro:
      "A voice-first forms app for elderly and first-time smartphone users. It reads each question aloud and fills the answer from what you say. Built for the Whispr Flow hackathon.",
    does: [
      "Reads form questions aloud and fills answers from speech, in Telugu and other Indian languages.",
      "A two-person voice translator, so two people can talk across languages.",
      "Checks messages for signs of fraud before you act on them.",
      "Shares filled forms on WhatsApp and adds calendar reminders.",
    ],
    madeWith: ["JavaScript", "Node.js", "Sarvam AI", "PWA", "Docker"],
    github: "https://github.com/chethanchowdharykantamneni-design/VaaniForm",
    tape: "#f7d046",
    mark: "rgba(247, 208, 70, 0.55)",
    art: "vaaniform",
  },
  {
    slug: "cyberlink-ai",
    name: "CyberLink-AI",
    kind: "Hackathon",
    year: 2026,
    summary: "Compares crime cases and shows what links them.",
    intro:
      "A tool built for Smart India Hackathon to help with crime investigations. It compares different cases side by side and shows what they have in common.",
    does: [
      "Compares details across different crime cases.",
      "Shows the links between cases, so patterns are easier to spot.",
    ],
    madeWith: [],
    note: "The code for this one is private.",
    tape: "#ef6b4a",
    mark: "rgba(239, 107, 74, 0.35)",
    art: "cyberlink",
  },
  {
    slug: "scam-kavach",
    name: "Scam Kavach",
    kind: "UI/UX design",
    year: 2026,
    summary: "Helps people spot online scams and protect themselves.",
    intro:
      "A platform that helps people understand, identify and deal with online scams. I work on it as the UI/UX designer.",
    does: [
      "Designing clear, user-friendly interfaces for the platform.",
      "Improving the overall experience and accessibility.",
      "Turning project requirements into layouts with the team.",
    ],
    madeWith: ["UI design", "UX design", "Wireframing", "Prototyping"],
    role: "UI/UX Designer",
    live: "https://scam-kavach.vercel.app",
    tape: "#f39ac0",
    mark: "rgba(243, 154, 192, 0.5)",
    art: "scamkavach",
  },
  {
    slug: "unique-products",
    name: "Unique Products Discovery Platform",
    kind: "Concept & design",
    year: 2026,
    summary: "Discover unique products from small makers.",
    intro:
      "The concept and design for a Unique Products Discovery Platform: a place to find and buy things that are hard to find on regular shopping sites.",
    does: [
      "Puts small creators, independent sellers and local makers first.",
      "Interest-based discovery instead of endless search results.",
      "Focused on unique products you would not find elsewhere.",
    ],
    madeWith: ["Product design", "UI design", "Design thinking"],
    role: "Concept and design",
    tape: "#7fd6b0",
    mark: "rgba(127, 214, 176, 0.5)",
    art: "discovery",
  },
];

export const about = {
  paragraphs: [
    [
      { text: "I'm Chethan, a Computer Science student at Newton School of Technology, Bengaluru, passionate about " },
      { text: "building technology that solves real-world problems", mark: "yellow" },
      { text: "." },
    ],
    [
      { text: "I believe in " },
      { text: "learning by doing", mark: "yellow" },
      { text: ". I enjoy " },
      { text: "turning ideas into working products", mark: "yellow" },
      { text: " and exploring how technology can make a difference." },
    ],
    [
      { text: "Beyond coding, I'm into " },
      { text: "Generative AI & Open Source", mark: "yellow" },
      { text: ", competitive programming, and music production." },
    ],
  ] as { text: string; mark?: "yellow" }[][],
  from: "Bellary",
  living: "Bengaluru",
  communities: ["Developer & open-source", "Competitive programming", "AI/ML & tech"],
  learning: [
    "Python and problem-solving",
    "Data Structures and Algorithms",
    "Generative AI and Machine Learning",
    "Open-source development and GitHub",
    "Full-stack software development",
  ],
  ticket: {
    small: "Admit one",
    title: "FIRST INTERNSHIP",
    sub: "Build, ship, contribute",
  },
  sticker: { label: "VaaniForm", href: "/work/vaaniform" },
};

export type Milestone = {
  date: string;
  title: string;
  text: string;
  status: "DONE" | "NEXT";
  color: string;
};

export const timeline: Milestone[] = [
  {
    date: "Aug 2026",
    title: "Joined Newton School of Technology",
    text: "B.Tech Computer Science (AI) with S-VYASA. Class of 2030.",
    status: "DONE",
    color: "#f7d046",
  },
  {
    date: "Aug 2026",
    title: "Built CyberLink-AI for Smart India Hackathon",
    text: "A tool that compares crime cases and shows what links them.",
    status: "DONE",
    color: "#7aa7ff",
  },
  {
    date: "Oct 2026",
    title: "WorldQuant Research Consultant",
    text: "Building and testing alphas on WorldQuant BRAIN, tuned for Sharpe, Fitness and Turnover.",
    status: "DONE",
    color: "#ef6b4a",
  },
  {
    date: "Nov 2026",
    title: "Built VaaniForm for the Whispr Flow hackathon",
    text: "Voice-first forms for elderly and first-time smartphone users.",
    status: "DONE",
    color: "#7fd6b0",
  },
  {
    date: "Next",
    title: "Next stop: first internship",
    text: "Launch meaningful projects, contribute to open source, and land my first software internship.",
    status: "NEXT",
    color: "#f39ac0",
  },
];
