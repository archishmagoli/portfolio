// All of the site's content lives here. Edit this file to update the page.
// Lines marked TODO are placeholders to fill in.

export const site = {
  name: "Archie Goli",
  initials: "AG",
  role: "Software Engineer",
  tagline:
    "I build things at scale that solve real problems for customers.",
  location: "", // TODO: e.g. "Seattle, WA"
  avatar: "/profile-pic.png",
  email: "archishma.goli@gmail.com",
  resume:
    "https://drive.google.com/file/d/15mAtStu9Rzl2g4MFhTz3-qiHscIpqTVm/view?usp=sharing", // TODO: link your current resume
  socials: [
    { label: "GitHub", href: "https://github.com/archishmagoli", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/archishma-goli/", icon: "linkedin" },
    { label: "Email", href: "mailto:archishma.goli@gmail.com", icon: "mail" },
  ],
  about: [
    "I'm interested in AI and machine learning, and I'm digging into distributed systems: building things at scale that directly impact the people using them. I studied Computer Science and Math at Georgia Tech. Outside of work, you'll find me on a run or playing the violin.",
  ],
  skills: [
    "Python", "TypeScript", "Java", "React", "Next.js", "AWS", "SQL",
    "LLMs & agents", "PyTorch", "Data pipelines",
  ], // TODO: adjust to taste
};

export type Experience = {
  company: string;
  title: string;
  period: string; // TODO: fill in dates, e.g. "Jun 2025 – Present"
  badge?: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "Microsoft",
    title: "Software Engineer",
    period: "Present", // TODO: add start month, e.g. "Jul 2026 – Present"
    points: [],
    tags: [],
  },
  {
    company: "Lockchain",
    title: "Software Engineering Intern",
    period: "", // TODO: e.g. "May 2025 – Aug 2025" (hidden until filled in)
    points: ["Built an LLM-powered chatbot end to end, used by enterprise clients."],
    tags: ["LLMs", "AWS", "OpenAI"],
  },
  {
    company: "Microsoft",
    title: "Software Engineering Intern",
    period: "", // TODO: e.g. "May 2025 – Aug 2025" (hidden until filled in)
    points: ["Built AI features for Microsoft Teams."],
    tags: ["AI agents"],
  },
  {
    company: "Amazon Web Services",
    title: "Software Development Engineer Intern",
    period: "", // TODO: e.g. "May 2025 – Aug 2025" (hidden until filled in)
    points: ["Designed and shipped an internal CLI tool for service onboarding."],
    tags: ["Developer tools"],
  },
  {
    company: "Amazon Web Services",
    title: "Software Development Engineer Intern",
    period: "", // TODO: e.g. "May 2025 – Aug 2025" (hidden until filled in)
    points: ["Cut a production data pipeline's runtime from 24 hours to 6."],
    tags: ["Glue", "Lambda", "SQS"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  highlight?: string;
};

export const projects: Project[] = [
  {
    title: "Restaurant Review Prediction",
    description:
      "Predicts a user's restaurant rating from their review history. Compared logistic regression, a custom neural network and XGBoost, reaching 94% accuracy.",
    tags: ["Python", "XGBoost", "PyTorch"],
    highlight: "Best Undergraduate Project",
    href: "", // TODO: repo link
  },
  {
    title: "QuakeCaster",
    description:
      "A fully automated earthquake lab simulation that re-enacts strike-slip faults. Used by 150+ students each semester in Georgia Tech's Earth and Atmospheric Sciences labs.",
    tags: ["Hardware", "Python", "System design"],
    href: "https://github.com/archishmagoli/QuakeCaster",
  },
  {
    title: "Cell Tower Wildlife Detection",
    description:
      "An ML pipeline for Verizon that detects birds and nests on cell towers. Led the tower identification subteam and proposed a multi-model R-CNN pipeline. (Break Through Tech AI Studio)",
    tags: ["Computer vision", "R-CNN", "ResNet50"],
  },
  {
    title: "Waste Disposal Assistant",
    description:
      "Scan an item or describe it, and the agent explains how to dispose of it under local rules, with calendar reminders for pickup days. (Break Through Tech Agentic AI)",
    tags: ["Agents", "Expo", "Render"],
  },
];
