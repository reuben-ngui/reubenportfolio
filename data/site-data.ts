// ============================================================================
// SITE DATA — the single source of truth for every piece of content on the
// site. Every component reads from here instead of hard-coding copy, so the
// entire portfolio can be updated by editing this file alone.
// ============================================================================

export type NavLink = {
  label: string;
  href: string;
};

export type Stat = {
  icon: "briefcase" | "shield" | "chart" | "award";
  value: string;
  label: string;
};

export type ExpertiseItem = {
  icon: "calculator" | "alertTriangle" | "heartPulse" | "users" | "coins" | "pieChart";
  label: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "linkedin" | "mail" | "mapPin" | "github" | "twitter";
};

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export const site = {
  brand: {
    initials: "RA",
    name: "Reuben Actuary",
    tagline: "Actuarial Professional",
  },

  nav: {
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Expertise", href: "#expertise" },
      { label: "Projects", href: "#projects" },
      { label: "Certifications", href: "#certifications" },
      { label: "Blog", href: "#blog" },
      { label: "Contact", href: "#contact" },
    ] as NavLink[],
    cta: {
      label: "Download CV",
      href: "/cv/reuben-actuary-cv.pdf",
    },
  },

  hero: {
    eyebrow: "Actuarial Professional",
    headline: ["Turning Data into", "Decisions.", "Today. Tomorrow. Always."],
    subhead:
      "I am an actuary passionate about risk, data and financial security. I help organizations and individuals make informed decisions for a better future.",
    primaryCta: { label: "View My Work", href: "#projects" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
    portraitSrc: "/images/portrait.jpg",
    portraitAlt: "Portrait of Reuben, an actuarial professional",
    floatingMetrics: ["8.74%", "3.21%", "2.01%", "7.11%"],
  },

  about: {
    eyebrow: "About Me",
    heading: ["Actuary. Analyst.", "Problem Solver."],
    body: "I am a detail-oriented actuary with a strong foundation in mathematics, statistics and financial theory. I specialize in quantifying risk, building models and deriving insights that drive strategic decisions.",
    bullets: [
      { icon: "cap", text: "BSc Actuarial Science" },
      { icon: "clock", text: "4+ Years Experience" },
      { icon: "code", text: "Strong in Python, R, Excel, SQL" },
      { icon: "user", text: "Member, Institute of Actuaries" },
    ],
    cta: { label: "More About Me", href: "#about" },
    stats: [
      { icon: "briefcase", value: "4+", label: "Years Experience" },
      { icon: "shield", value: "10+", label: "Projects Completed" },
      { icon: "chart", value: "100%", label: "Client Satisfaction" },
      { icon: "award", value: "3", label: "Professional Exams" },
    ] as Stat[],
  },

  expertise: {
    eyebrow: "Expertise",
    items: [
      { icon: "calculator", label: "Actuarial Modeling" },
      { icon: "alertTriangle", label: "Risk Assessment" },
      { icon: "heartPulse", label: "Life & Health Insurance" },
      { icon: "users", label: "Pension & Benefits" },
      { icon: "coins", label: "Pricing & Reserving" },
      { icon: "pieChart", label: "Data Analysis & Visualization" },
    ] as ExpertiseItem[],
  },

  projects: {
    eyebrow: "Featured Projects",
    items: [
      {
        title: "Life Insurance Pricing Model",
        description:
          "Developed a mortality model and premium calculation tool using R.",
        tags: ["R"],
        image: "/images/project-life-insurance.jpg",
        href: "#",
      },
      {
        title: "Claim Prediction Model",
        description:
          "Built a machine learning model to predict health insurance claims.",
        tags: ["Python", "Machine Learning"],
        image: "/images/project-claim-prediction.jpg",
        href: "#",
      },
      {
        title: "IFRS 17 Impact Analysis",
        description:
          "Analyzed the financial impact of IFRS 17 on insurance contracts.",
        tags: ["Excel", "IFRS 17"],
        image: "/images/project-ifrs17.jpg",
        href: "#",
      },
    ] as Project[],
    cta: { label: "View All Projects", href: "#projects" },
  },

  cta: {
    heading: "Let's Work Together",
    body: "I'm open to opportunities in actuarial roles, consulting and data-driven projects.",
    button: { label: "Get In Touch", href: "#contact" },
  },

  footer: {
    description:
      "Turning data into decisions — actuarial modeling, risk assessment and insights for a better future.",
    columns: [
      {
        title: "Quick Links",
        links: [
          { label: "Home", href: "#home" },
          { label: "About", href: "#about" },
          { label: "Expertise", href: "#expertise" },
          { label: "Projects", href: "#projects" },
        ],
      },
      {
        title: "More",
        links: [
          { label: "Projects", href: "#projects" },
          { label: "Certifications", href: "#certifications" },
          { label: "Blog", href: "#blog" },
          { label: "Contact", href: "#contact" },
        ],
      },
      {
        title: "Expertise",
        links: [
          { label: "Actuarial Modeling", href: "#expertise" },
          { label: "Risk Assessment", href: "#expertise" },
          { label: "Pricing & Reserving", href: "#expertise" },
          { label: "Pension & Benefits", href: "#expertise" },
          { label: "Data Analysis", href: "#expertise" },
        ],
      },
    ] as FooterColumn[],
    socials: [
      { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
      { label: "Email", href: "mailto:hello@reubenactuary.com", icon: "mail" },
      { label: "Nairobi, Kenya", href: "#", icon: "mapPin" },
    ] as SocialLink[],
    copyright: `© ${new Date().getFullYear()} Reuben Actuary. All rights reserved.`,
  },
};

export type SiteData = typeof site;
