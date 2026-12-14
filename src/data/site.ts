// All of the site's content lives here. Edit this file to update the page.

export const site = {
  name: "Archie Goli",
  initials: "AG",
  role: "Software Engineer",
  tagline:
    "Hi! I'm an engineer and recent grad from Georgia Tech. I'm interested in AI/machine learning and distributed systems.",
  location: "Seattle, WA",
  avatar: "/profile-pic.jpg",
  email: "archishma.goli@gmail.com",
  resume:
    "https://drive.google.com/file/d/1EN2dLy02T6rfJcyk8KArn-0Alrzab-lP/view?usp=sharing",
  socials: [
    { label: "GitHub", href: "https://github.com/archishmagoli", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/archishma-goli/", icon: "linkedin" },
    { label: "Email", href: "mailto:archishma.goli@gmail.com", icon: "mail" },
  ],
  contact:
    "Always happy to chat, whether it's about AI, something you're building, or just to say hi.",
  skills: [
    {
      group: "Programming & Development",
      items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "C/C++", "Flask", "REST APIs"],
    },
    {
      group: "AI, ML & Data",
      items: ["LLMs & agents", "MCP", "LangChain", "LangGraph", "PyTorch", "TensorFlow", "Keras", "scikit-learn", "pandas"],
    },
    {
      group: "Infrastructure & Platforms",
      items: ["AWS", "Microsoft Azure", "Docker", "Linux", "Git/GitHub", "MySQL", "MongoDB"],
    },
  ],
};

export type Experience = {
  company: string;
  title: string;
  period: string; // e.g. "Jun 2026 – Present"; leave empty to hide
  badge?: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "Microsoft",
    title: "Software Engineer",
    period: "Jun 2026 – Present",
    points: ["Building agents and evals for Microsoft Teams."],
    tags: ["AI agents", "Evals"],
  },
  {
    company: "Lockchain",
    title: "Engineering Intern",
    period: "Jan 2026 – Apr 2026",
    points: ["Developed an AI chatbot, plus a custom MCP server and the tools that connect to it."],
    tags: ["LLMs", "MCP", "Python", "AWS Lambda"],
  },
  {
    company: "Amazon Web Services (AWS)",
    title: "Software Development Engineer Intern",
    period: "Aug 2025 – Nov 2025",
    points: ["Created a CLI tool that helps internal teams onboard to our team's service."],
    tags: ["TypeScript", "AWS SDK", "Developer tools"],
  },
  {
    company: "Microsoft",
    title: "Software Engineering Intern",
    period: "May 2025 – Aug 2025",
    points: ["Delivered enterprise AI features for agents in Microsoft Teams."],
    tags: ["AI agents"],
  },
  {
    company: "Amazon Web Services (AWS)",
    title: "Software Development Engineer Intern",
    period: "May 2024 – Aug 2024",
    points: ["Automated big data workflows that process enterprise accounts."],
    tags: ["Glue", "Spark", "EventBridge", "S3"],
  },
];

export type Education = {
  school: string;
  degree: string;
  period: string; // leave empty to hide
  points: string[];
};

export const education: Education[] = [
  {
    school: "Georgia Institute of Technology",
    degree: "B.S. Computer Science, Minor in French",
    period: "May 2026",
    points: ["Specializations: Artificial Intelligence, Computer Networking", "GPA: 3.97"],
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
    title: "Landfill Legends",
    description:
      "An AI agent that takes the guesswork out of household waste. Scan or describe an item, and it explains how to dispose of it under local rules, with calendar reminders for pickup days. (Break Through Tech Fellowship)",
    tags: ["Agents", "LangChain", "LangGraph"],
    href: "https://docs.google.com/presentation/d/1G_hVJzrnCDuELU3soQY0v4cL1-FpQ69EynyY8wLO23w/preview",
  },
  {
    title: "Project Falcon",
    description:
      "An ML pipeline for Verizon that detects birds and nests on cell towers. Led the tower identification subteam and proposed a multi-model R-CNN pipeline. (Break Through Tech Fellowship)",
    tags: ["Computer vision", "R-CNN", "ResNet50"],
    href: "https://docs.google.com/presentation/d/1De3J5RU73_zgaJ0odViu-EzCGnG5bS6vOVUelW6KfCY/preview",
  },
  {
    title: "QuakeCaster",
    description:
      "A fully automated earthquake lab simulation that re-enacts strike-slip faults. Used by 150+ students each semester in Georgia Tech's Earth and Atmospheric Sciences labs.",
    tags: ["Hardware", "Python", "System design"],
    href: "https://github.com/archishmagoli/QuakeCaster",
  },
  {
    title: "Restaurant Review Prediction",
    description:
      "Predicts a user's restaurant rating from their review history. Compared logistic regression, a custom neural network and XGBoost, reaching 94% accuracy.",
    tags: ["Python", "XGBoost", "Keras"],
    highlight: "Best Undergraduate Project",
    href: "https://docs.google.com/presentation/d/19QnCvYBqIyuB1zCnntIupPnlAl4IXbv5kkwTIqHT8a8/preview",
  },
];
