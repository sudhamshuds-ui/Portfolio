export type ProjectSlug = "avni-os" | "sense" | "google" | "forage" | "checkpoint";

export type MediaAsset = {
  id: string;
  label: string;
  caption?: string;
  aspectRatio?: string; // e.g. "16 / 9", "4 / 3", "16 / 10"
  tone?: "dark" | "light";
  /** Hosted video URLs (Cloudflare R2 / Vercel Blob / `/media/...`) */
  videoWebm?: string;
  videoMp4?: string;
  /** Static poster or image URL */
  imageSrc?: string;
  alt: string;
  /** Optional Vimeo / external video embed URL */
  embedUrl?: string;
};

export type PrototypeTab = {
  id: string;
  label: string;
  url: string;
  canvasFocusId?: string;
};

export type CaseSection = {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  callout?: {
    label: string;
    body: string;
  };
  metrics?: { value: string; label: string }[];
  media?: MediaAsset[];
  prototype?: {
    title: string;
    tabs: PrototypeTab[];
  };
};

export type Project = {
  slug: ProjectSlug;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  team: string;
  timeline: string;
  stack: string;
  tags: string[];
  featured?: boolean;
  protected?: boolean;
  badge?: string;
  stageTone: "dark" | "light";
  cardMedia: MediaAsset;
  heroMedia?: MediaAsset;
  liveUrl?: string;
  repoUrl?: string;
  canvasFocusId?: string;
  sections: CaseSection[];
};

export const PROJECTS: Project[] = [
  {
    slug: "avni-os",
    index: "01",
    title: "AvniOS",
    shortTitle: "AvniOS",
    tagline: "A vehicle OS lives or dies by how it moves.",
    summary:
      "Motion language, interaction behaviours, state transitions, and launch film for a modular white-label vehicle operating system.",
    year: "2025 — 2026",
    role: "Product Design, Motion Design, Interactions, CGI",
    team: "David Carvalho, Sudhamshu",
    timeline: "2025 — 2026",
    stack: "After Effects, Cinema 4D, Rive, Figma",
    tags: ["Vehicle OS", "Motion System", "Product Design", "CGI"],
    featured: true,
    stageTone: "dark",
    cardMedia: {
      id: "avni-card",
      label: "AvniOS — Motion System Flagship",
      aspectRatio: "16 / 9",
      tone: "dark",
      alt: "AvniOS modular vehicle operating system motion showcase",
    },
    heroMedia: {
      id: "avni-hero",
      label: "AvniOS — Hero Motion Reel",
      caption: "Modular cluster & center-console motion choreography.",
      aspectRatio: "16 / 9",
      tone: "dark",
      alt: "AvniOS hero cluster and dashboard motion reel",
    },
    sections: [
      {
        id: "overview",
        number: "01",
        title: "Overview",
        paragraphs: [
          "AvniOS is a modular, white-label vehicle operating system designed to adapt across multiple vehicle brands and use cases.",
          "The product direction and UI were led by the creative director. My role extended beyond the screen: shaping the motion language, interaction behaviours, state transitions, and the cinematic film built to communicate the system's world.",
        ],
      },
      {
        id: "motion-as-identity",
        number: "02",
        title: "Motion as an Identity",
        paragraphs: [
          "A brand identity is not just a mark. It is how that mark moves, and what moves around it. For Avni, motion is not a layer on top of the identity — it is the identity.",
          "The logo, the typography, and the system were all designed to move together, connected by a single shared motion grammar that scales from subtle instrument-cluster transitions to full-screen brand moments.",
        ],
        media: [
          {
            id: "avni-identity-reel",
            label: "Identity & Kinetic Wordmark Studies",
            caption: "Drop exported AvniOS identity reel (.mp4 / .webm + poster).",
            aspectRatio: "16 / 9",
            tone: "dark",
            alt: "AvniOS identity kinetic motion studies",
          },
        ],
      },
      {
        id: "heart-of-the-system",
        number: "03",
        title: "The Heart of the System",
        paragraphs: [
          "Every surface in a vehicle cockpit competes for driver attention. Rather than decorating transitions, we defined core spatial and timing primitives so alerts, navigation states, and driving modes feel calm, predictable, and glanceable at speed.",
        ],
        callout: {
          label: "Copy migration note",
          body: "Your live Framer page had repeated copy across sections 03–06. Swap in your exact notes on the AvniOS motion tokens, easing curves, and core interaction states here.",
        },
        media: [
          {
            id: "avni-system-core",
            label: "Core Timing, Easing & Spatial Primitives",
            caption: "Use the 0.5x toggle on any reel to inspect curves frame-by-frame.",
            aspectRatio: "16 / 9",
            tone: "dark",
            alt: "AvniOS core motion system primitives",
          },
        ],
      },
      {
        id: "motion-across-system",
        number: "04",
        title: "Motion Across the System",
        paragraphs: [
          "Translating the core grammar across drive modes, climate controls, media handoffs, and multi-brand white-label skins — ensuring different OEMs inherit fluid choreography without losing their own brand character.",
        ],
        media: [
          {
            id: "avni-across-1",
            label: "Drive Mode & Cluster Transitions",
            caption: "State continuity between cluster and center display.",
            aspectRatio: "16 / 9",
            tone: "dark",
            alt: "AvniOS drive mode transition reels",
          },
          {
            id: "avni-across-2",
            label: "Component Micro-Interactions",
            caption: "Tactile feedback and glanceable state shifts.",
            aspectRatio: "16 / 9",
            tone: "dark",
            alt: "AvniOS component micro-interaction reels",
          },
        ],
      },
      {
        id: "the-film",
        number: "05",
        title: "The Film",
        paragraphs: [
          "To communicate the feeling of AvniOS beyond flat interface decks, we produced a CGI launch film pairing real-world lighting and cockpit pacing with the live motion system.",
        ],
        media: [
          {
            id: "avni-film",
            label: "AvniOS Launch Film (Vimeo / Self-hosted MP4)",
            caption: "Attach your Vimeo embed URL or hosted MP4 in content/projects.ts.",
            aspectRatio: "16 / 9",
            tone: "dark",
            alt: "AvniOS CGI launch film",
          },
        ],
      },
      {
        id: "looking-ahead",
        number: "06",
        title: "Reflection & Looking Ahead",
        paragraphs: [
          "Designing motion for an operating system rather than a standalone campaign shifted how I think about timing: every curve becomes a reusable rule, and restraint matters just as much as spectacle.",
        ],
      },
    ],
  },
  {
    slug: "sense",
    index: "02",
    title: "Sense",
    shortTitle: "Sense",
    tagline: "Tactile mobile motion, interaction language, and visual craft.",
    summary:
      "End-to-end mobile interaction system, fluid gesture choreography, and visual language crafted for everyday touch feel.",
    year: "2025",
    role: "Motion Design, Interaction Design, Visual Design",
    team: "Product & Engineering",
    timeline: "2025",
    stack: "After Effects, Rive, Figma, Prototyping",
    tags: ["Mobile", "Motion", "Interaction", "Visual"],
    protected: true,
    badge: "Locked",
    stageTone: "dark",
    cardMedia: {
      id: "sense-card",
      label: "Sense — Mobile Interaction System",
      aspectRatio: "4 / 3",
      tone: "dark",
      alt: "Sense mobile motion and interaction preview",
    },
    sections: [
      {
        id: "overview",
        number: "01",
        title: "Overview",
        paragraphs: [
          "This private case study walks through the mobile motion architecture, gesture transitions, and visual polish developed for Sense.",
          "All 14 motion reels and narrative details live securely on the server and are only rendered after password verification.",
        ],
        media: [
          {
            id: "sense-hero-reel",
            label: "Sense — Mobile Motion Overview Reel",
            caption: "Drop exported Sense reels into your R2 / Vercel Blob bucket and wire URLs in content/projects.ts.",
            aspectRatio: "16 / 9",
            tone: "dark",
            alt: "Sense mobile motion overview reel",
          },
        ],
      },
      {
        id: "interaction-language",
        number: "02",
        title: "Gesture & State Choreography",
        paragraphs: [
          "Built around interruptible touch physics so sheets, transitions, and micro-feedback respond immediately to finger velocity rather than playing canned timelines.",
        ],
        media: [
          {
            id: "sense-gestures",
            label: "Gesture & Sheet Physics Studies",
            caption: "Supports 0.5x slow-motion playback for reviewing easing curves.",
            aspectRatio: "16 / 9",
            tone: "dark",
            alt: "Sense gesture and sheet motion studies",
          },
        ],
      },
      {
        id: "visual-craft",
        number: "03",
        title: "Visual Craft & Micro-Moments",
        paragraphs: [
          "Fine-tuning transitions, state handoffs, and visual hierarchy across key user journeys so every touch feels calm, cohesive, and unmistakable.",
        ],
      },
    ],
  },
  {
    slug: "google",
    index: "03",
    title: "Google × Apparent",
    shortTitle: "Google",
    tagline: "Selected motion, visual craft, and interactive design work at Apparent.",
    summary:
      "Current studio work for Google as a Designer at Apparent in Sydney — spanning motion systems, brand craft, and digital experiences.",
    year: "2026",
    role: "Designer (Intern)",
    team: "Apparent Sydney",
    timeline: "2026 — Present",
    stack: "Motion Design, Design Systems, Interactive Prototyping",
    tags: ["Apparent Sydney", "Motion", "Visual Craft"],
    protected: true,
    badge: "Locked",
    stageTone: "dark",
    cardMedia: {
      id: "google-card",
      label: "Google — Apparent Sydney",
      aspectRatio: "4 / 3",
      tone: "dark",
      alt: "Google studio work at Apparent Sydney (password protected)",
    },
    sections: [
      {
        id: "overview",
        number: "01",
        title: "Context & Role",
        paragraphs: [
          "Selected client work created for Google while interning as a Designer at Apparent in Sydney.",
          "Because portions of this engagement are active and under NDA, project visuals, process artifacts, and shipped deliverables are gated server-side and shared on request.",
        ],
        callout: {
          label: "Ready for your Google × Apparent content",
          body: "Drop your approved project chapters, reels, and stills into content/projects.ts once cleared to share privately with hiring teams.",
        },
        media: [
          {
            id: "google-hero",
            label: "Google × Apparent — Selected Deliverables",
            caption: "Server-gated stage ready for approved reels and stills.",
            aspectRatio: "16 / 9",
            tone: "dark",
            alt: "Google work at Apparent Sydney",
          },
        ],
      },
      {
        id: "craft-and-systems",
        number: "02",
        title: "Motion & Visual Execution",
        paragraphs: [
          "Focused on high visual craft, brand fidelity, and responsive interaction polish across digital touchpoints — translating studio direction into crisp, shippable motion and interface details.",
        ],
      },
    ],
  },
  {
    slug: "forage",
    index: "04",
    title: "Forage",
    shortTitle: "Forage",
    tagline: "Stylizing 3D ingredients into a painterly cooking playground.",
    summary:
      "An interactive 3D cooking mini-game and shader lab built with Three.js and Rapier physics — turning 3D ingredients into washed-watercolour art.",
    year: "2026",
    role: "Design, Art Direction, Creative Engineering",
    team: "Solo Build",
    timeline: "2026 — Ongoing",
    stack: "Three.js, Rapier3D, React 19, Motion, GSAP, Base UI",
    tags: ["3D & Shaders", "Interactive Build", "Physics", "Motion"],
    badge: "Live Build",
    stageTone: "light",
    liveUrl: "https://forage-style-lab.vercel.app/kitchen",
    repoUrl: "https://github.com/sudhamshuds-ui/forage-style-lab",
    canvasFocusId: "forage-kitchen",
    cardMedia: {
      id: "forage-card",
      label: "Forage — Painterly 3D Kitchen & Style Lab",
      aspectRatio: "4 / 3",
      tone: "light",
      alt: "Forage 3D watercolour cooking mini-game and shader style lab",
    },
    sections: [
      {
        id: "overview",
        number: "01",
        title: "Overview",
        paragraphs: [
          "Forage started as an exploration of discovery-led interaction: what if a web cooking mini-game felt less like rigid 3D geometry and more like a living, washed-watercolour illustration you can physically play with?",
          "Built from scratch in code with Three.js, Rapier3D physics, custom stylized shading, and Motion/GSAP choreography, Forage splits into two connected tools: the Kitchen mini-game and the Style Lab for tuning painterly ingredients.",
        ],
        metrics: [
          { value: "Three.js + Rapier3D", label: "Real-world gravity & center-of-gravity plating physics" },
          { value: "Watercolour Shader", label: "Calm washed shapes & soft glows over raw realism" },
          { value: "2 Live Surfaces", label: "Playable Kitchen mini-game + Style Lab workbench" },
        ],
      },
      {
        id: "live-build",
        number: "02",
        title: "Play the Live Prototype",
        paragraphs: [
          "Switch directly between the Kitchen mini-game and the Style Lab below. Click once inside the frame to interact without hijacking page scroll, or jump straight to the piece inside my infinite Artifacts canvas.",
        ],
        prototype: {
          title: "Forage Interactive Build",
          tabs: [
            {
              id: "kitchen",
              label: "Kitchen Mini-Game",
              url: "https://forage-style-lab.vercel.app/kitchen",
              canvasFocusId: "forage-kitchen",
            },
            {
              id: "style-lab",
              label: "Style Lab",
              url: "https://forage-style-lab.vercel.app/",
              canvasFocusId: "forage-style-lab",
            },
          ],
        },
      },
      {
        id: "craft-pillars",
        number: "03",
        title: "Three Craft Rules Learned Along the Way",
        paragraphs: [
          "Cohesion — a dish, not pieces on a plate: Early automated compositions placed ingredients neatly in rings with too much empty plate showing. Grounding plating against generated visual references let ingredients lean, tuck, and overlap naturally into one cohesive silhouette.",
          "Physics — real-world rest: Using Rapier3D physics ensures every ingredient rests where its center of gravity is supported — nothing levitates, and nothing awkwardly intersects.",
          "Painting — restraint beats realism: Pushing textures toward realism broke the magic. Pulling back to vibrant watercolour washes, calm color shapes, and soft lighting gave the 3D scene genuine warmth.",
        ],
      },
      {
        id: "next-steps",
        number: "04",
        title: "What’s Next",
        paragraphs: [
          "Forage is actively evolving from a playable prototype into a fuller discovery-driven cooking experience — refining dish progression, sound design, tactile micro-interactions, and responsive touch play.",
        ],
      },
    ],
  },
  {
    slug: "checkpoint",
    index: "05",
    title: "Checkpoint",
    shortTitle: "Checkpoint",
    tagline: "A calm personal inspiration hub for X bookmarks.",
    summary:
      "Full-stack web board and Manifest V3 Chrome extension for importing, triaging, tagging, and organizing visual inspiration without X API fees.",
    year: "2026",
    role: "Product Design, Interaction Design, Full-Stack Engineering",
    team: "Solo Build",
    timeline: "2026",
    stack: "React 19, WXT (MV3), Supabase, Base UI, dnd-kit, cmdk, Sonner",
    tags: ["Product Build", "Chrome Extension", "Design Engineering"],
    badge: "Live Build",
    stageTone: "light",
    liveUrl: "https://checkpoint-psi-three.vercel.app/",
    repoUrl: "https://github.com/sudhamshuds-ui/checkpoint",
    canvasFocusId: "checkpoint",
    cardMedia: {
      id: "checkpoint-card",
      label: "Checkpoint — Personal Inspiration Hub",
      aspectRatio: "4 / 3",
      tone: "light",
      alt: "Checkpoint visual bookmark triage board and Chrome extension",
    },
    sections: [
      {
        id: "overview",
        number: "01",
        title: "The Problem",
        paragraphs: [
          "As a motion and visual designer, half my best references live buried inside X bookmarks — a flat chronological feed with no folders, no notes on why I saved something, and no clean way to pull frames straight into Figma.",
          "I built Checkpoint as the calm, tactile inspiration tool I actually wanted to use every day: a Pinterest-style visual board backed by Supabase and paired with a Chrome extension that syncs bookmarks automatically without paying for the X API.",
        ],
        metrics: [
          { value: "Web + MV3 Ext", label: "Live capture on bookmark + automatic inbox sync" },
          { value: "Copy to Figma", label: "One-click image or video-frame copy right from lightbox" },
          { value: "Keyboard-first", label: "Command palette, arrow stepping, drag-to-file folders" },
        ],
      },
      {
        id: "live-demo",
        number: "02",
        title: "Try the Interactive Demo",
        paragraphs: [
          "Explore the live Checkpoint board directly below — browse the visual grid, open posts in detail view, inspect folders and color-coded tags, or launch it inside my Artifacts canvas.",
        ],
        prototype: {
          title: "Checkpoint Live Board",
          tabs: [
            {
              id: "board",
              label: "Live Demo Board",
              url: "https://checkpoint-psi-three.vercel.app/",
              canvasFocusId: "checkpoint",
            },
          ],
        },
      },
      {
        id: "interaction-details",
        number: "03",
        title: "Interaction & Engineering Craft",
        paragraphs: [
          "Triage-first workflow: Unsorted bookmarks land in a clean three-column image-only Inbox with live counts. Hover reveals quick sorting or removal with instant undo toasts (Sonner), while folders accept direct drag-and-drop filing (dnd-kit).",
          "Built for real daily speed: Keyboard stepping across posts, instant search across notes, tags, and authors (cmdk), accessible primitives (Base UI), and seamless auth sharing between the web app and the WXT Chrome extension via Supabase.",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: ProjectSlug): Project {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
