export const SITE = {
  name: "Sudhamshu",
  fullName: "Sudhamshu DS",
  url: "https://www.sudhamshu.com",
  email: "hello@sudhamshu.com", // Update with your preferred contact email
  location: "Sydney, Australia",
  timeZone: "Australia/Sydney",
  metaDescription:
    "Motion designer and design engineer creating motion systems, visual craft, and interactive builds. Master of Design at University of Sydney (2028) and Designer at Apparent.",
  links: {
    linkedin: "https://www.linkedin.com/in/sudhamshu-ds-247841172/",
    github: "https://github.com/sudhamshuds-ui",
    // Drop your PDF at `public/resume.pdf` so it opens cleanly on your own domain
    resume: "/resume.pdf",
    artifacts: "/artifacts",
  },
} as const;

export const ARTIFACT_HIGHLIGHTS = [
  {
    id: "forage-kitchen",
    title: "Forage Kitchen",
    tag: "Prototype",
    summary: "Interactive 3D painterly cooking mini-game with Rapier physics.",
    href: "/artifacts?focus=forage-kitchen",
  },
  {
    id: "forage-style-lab",
    title: "Forage Style Lab",
    tag: "Shader Lab",
    summary: "Watercolour shading & trading-card stylizer for 3D ingredients.",
    href: "/artifacts?focus=forage-style-lab",
  },
  {
    id: "checkpoint",
    title: "Checkpoint",
    tag: "Product Build",
    summary: "Personal inspiration hub & Chrome extension for X bookmarks.",
    href: "/artifacts?focus=checkpoint",
  },
  {
    id: "softbody01",
    title: "softbody01",
    tag: "Experiment",
    summary: "Real-time soft-body tactile motion study on the canvas.",
    href: "/artifacts?focus=softbody01",
  },
] as const;

export type NikeSlide = {
  id: string;
  label: string;
  year: string;
  caption: string;
  /** Populate with R2 / Vercel Blob / `/media/nike/...` URL when exported */
  videoWebm?: string;
  videoMp4?: string;
  poster?: string;
};

export const NIKE_SOCIALS: {
  title: string;
  subtitle: string;
  years: string;
  tags: string[];
  artifactsHref: string;
  slides: NikeSlide[];
} = {
  title: "Nike India — Store Launches & Socials",
  subtitle:
    "A curated series of motion reels produced for Nike India store openings and New Year social campaigns across 2024–2026.",
  years: "2024 — 2026",
  tags: ["Motion Design", "Social Campaigns", "Store Launches"],
  artifactsHref: "/artifacts",
  slides: [
    {
      id: "nike-ny-2026",
      label: "New Year 2026",
      year: "2026",
      caption: "Kinetic typography & countdown loop published on Nike India socials.",
    },
    {
      id: "nike-store-launch-01",
      label: "Flagship Store Launch",
      year: "2025",
      caption: "Launch motion package adapted across vertical social cutdowns.",
    },
    {
      id: "nike-ny-2025",
      label: "New Year 2025",
      year: "2025",
      caption: "Rhythmic graphic motion reel for the 2025 New Year campaign.",
    },
    {
      id: "nike-store-launch-02",
      label: "Retail Drop Motion",
      year: "2024",
      caption: "High-contrast graphic animation built for retail launch teasers.",
    },
    {
      id: "nike-ny-2024",
      label: "New Year 2024",
      year: "2024",
      caption: "Opening New Year kinetic reel shipped across Nike India channels.",
    },
  ],
};
