// All of the site's content lives here. Edit this file to update the page.

export const site = {
  name: "Archie Goli",
  initials: "AG",
  role: "Software Engineer",
  // One paragraph per line. The first is also the description search engines show.
  intro: [
    "Hi! I'm a recent grad from Georgia Tech who's interested in AI, machine learning, and building systems that scale.",
    "Off the clock, I'm usually out on a run, watching the latest sci-fi movie, or learning to cook a new dish. 🙂",
  ],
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
  logo?: string; // file in public/logos
  title: string;
  period: string; // e.g. "Jun 2026 – Present"; leave empty to hide
  badge?: string;
  points: string[];
  links?: { label: string; href: string }[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "Microsoft",
    logo: "/logos/microsoft.svg",
    title: "Software Engineer",
    period: "Jun 2026 – Present",
    points: ["Building agents and evals for Microsoft Teams."],
    tags: ["AI Agents", "Extensibility", "Agent Evaluation", "Time-Series Monitoring"],
  },
  {
    company: "Lockchain",
    logo: "/logos/lockchain.svg",
    title: "Engineering Intern",
    period: "Jan 2026 – Apr 2026",
    points: ["Developed an AI chatbot and a custom MCP server with 10+ tools for risk analysis."],
    tags: ["Python", "AWS Lambda", "LLMs", "MCP", "Streamlit"],
  },
  {
    company: "Amazon Web Services (AWS)",
    logo: "/logos/aws.svg",
    title: "Software Development Engineer Intern",
    period: "Aug 2025 – Nov 2025",
    points: ["Created a self-diagnostic CLI tool that streamlines service onboarding for internal teams."],
    tags: ["TypeScript", "Minimist", "AWS SDK", "CloudWatch"],
  },
  {
    company: "Microsoft",
    logo: "/logos/microsoft.svg",
    title: "Software Engineer Intern",
    period: "May 2025 – Aug 2025",
    points: ["Delivered enterprise AI features for agents on Microsoft Teams."],
    tags: ["AI Agents", "Experimentation", "Metrics Design", "Telemetry"],
  },
  {
    company: "Amazon Web Services (AWS)",
    logo: "/logos/aws.svg",
    title: "Software Development Engineer Intern",
    period: "May 2024 – Aug 2024",
    points: ["Automated big data workflows that process enterprise accounts."],
    tags: ["Python", "TypeScript", "AWS Glue", "EventBridge", "S3", "AWS CDK"],
  },
];

export type Education = {
  school: string;
  logo?: string;
  degree: string;
  period: string; // leave empty to hide
  points: string[];
};

export const education: Education[] = [
  {
    school: "Georgia Institute of Technology",
    logo: "/logos/georgia-tech.svg",
    degree: "B.S. Computer Science, Minor in French",
    period: "May 2026",
    points: ["Specializations: Artificial Intelligence, Computer Networking", "GPA: 3.97/4.0"],
  },
];

// Same shape as a job: `company` is the lab or team.
export const research: Experience[] = [
  {
    company: "Technologies & International Development Lab",
    logo: "/logos/georgia-tech.svg",
    title: "Undergraduate Researcher",
    period: "May 2023 – May 2026",
    points: [
      "Analyzed sentiment across 400,000+ social media posts to improve a health text-messaging initiative run by Emory Healthcare and the Morehouse School of Medicine.",
    ],
    tags: ["Python", "Sentiment Analysis", "Time Series", "Dash", "Plotly.js"],
  },
  {
    company: "Smart Stadium",
    logo: "/logos/georgia-tech.svg",
    title: "Lead Undergraduate Researcher",
    badge: "Best Paper Award",
    period: "Jan 2023 – May 2025",
    points: [
      "Led the design and deployment of an IoT sensor network that measures fan \"hypeness\" at Georgia Tech's Bobby Dodd Stadium.",
      "Published with the team in a Springer Nature journal and at the 2024 International Sports Analytics Conference (ISACE), where we won Best Paper.",
    ],
    links: [
      { label: "Journal paper", href: "https://link.springer.com/article/10.1007/s42979-024-03633-3" },
      { label: "Conference paper", href: "https://link.springer.com/chapter/10.1007/978-3-031-69073-0_3" },
    ],
    tags: ["IoT", "TCP/UDP", "Over-the-Air Updates", "Intel MCU"],
  },
];

export type Project = {
  title: string;
  emoji?: string;
  description: string;
  tags: string[];
  href?: string;
  highlight?: string;
};

export const projects: Project[] = [
  {
    title: "Landfill Legends",
    emoji: "♻️",
    description:
      "An AI agent that takes the guesswork out of household waste. Scan or describe an item, and it explains how to dispose of it under local rules, with calendar reminders for pickup days. (Break Through Tech Fellowship)",
    tags: ["Agents", "LangChain", "LangGraph"],
    href: "https://docs.google.com/presentation/d/1G_hVJzrnCDuELU3soQY0v4cL1-FpQ69EynyY8wLO23w/preview",
  },
  {
    title: "Project Falcon",
    emoji: "🦅",
    description:
      "Worked with Verizon engineers to detect birds and nests on cell towers using computer vision. Led the tower identification subteam and proposed a multi-model R-CNN pipeline. (Break Through Tech Fellowship)",
    tags: ["Computer Vision", "R-CNN", "ResNet50"],
    href: "https://docs.google.com/presentation/d/1De3J5RU73_zgaJ0odViu-EzCGnG5bS6vOVUelW6KfCY/preview",
  },
  {
    title: "QuakeCaster",
    emoji: "🌎",
    description:
      "A fully automated earthquake lab simulation that re-enacts strike-slip faults. Used by 150+ students each semester in Georgia Tech's Earth and Atmospheric Sciences labs.",
    tags: ["Hardware", "Python", "System Design"],
    href: "https://github.com/archishmagoli/QuakeCaster",
  },
  {
    title: "Restaurant Review Prediction",
    emoji: "🍽️",
    description:
      "Predicts a user's restaurant rating from their review history. Compared logistic regression, a custom neural network and XGBoost, reaching 94% accuracy.",
    tags: ["Python", "XGBoost", "Keras"],
    highlight: "Best Undergraduate Project",
    href: "https://docs.google.com/presentation/d/19QnCvYBqIyuB1zCnntIupPnlAl4IXbv5kkwTIqHT8a8/preview",
  },
];
