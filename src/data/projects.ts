export type Project = {
  id: string;
  titleKey: string;
  shortDescriptionKey: string;
  longDescriptionKey: string;
  tech: string[];
  image: string;
  /** Optional per-language preview (falls back to `image`) */
  imageByLocale?: { en?: string; ar?: string };
  /** Live site — add your URL when ready */
  demoUrl?: string;
  /** Public repo — omit for client / private work */
  repoUrl?: string;
  dashboardUrl?: string;
  authNote?: string;
  /** Still being built — shows an "In development" badge instead of "Live" */
  inDevelopment?: boolean;
};

export const imageFor = (project: Project, locale: "en" | "ar") =>
  project.imageByLocale?.[locale] || project.image;

const publicImage = (file: string) =>
  `${process.env.PUBLIC_URL || ""}/${file}`.replace(/\/+/g, "/");

export const PROJECTS: Project[] = [
  {
    id: "shahrazad",
    titleKey: "projects.shahrazad.title",
    shortDescriptionKey: "projects.shahrazad.shortDescription",
    longDescriptionKey: "projects.shahrazad.longDescription",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Shadcn/UI",
      "TanStack Query",
      "Zustand",
      "Zod",
      "Motion",
    ],
    image: publicImage("shahrazad-en.webp"),
    imageByLocale: {
      en: publicImage("shahrazad-en.webp"),
      ar: publicImage("shahrazad-ar.webp"),
    },
    demoUrl: "https://shahrazad-platform-eight.vercel.app/en",
    inDevelopment: true,
  },
  {
    id: "climate",
    titleKey: "projects.climate.title",
    shortDescriptionKey: "projects.climate.shortDescription",
    longDescriptionKey: "projects.climate.longDescription",
    tech: [
      "Astro",
      "TypeScript",
      "Decap CMS",
      "Pagefind",
      "MDX",
      "Arabic RTL / i18n",
      "WCAG 2.1 AA",
    ],
    image: publicImage("climate-en.webp"),
    imageByLocale: {
      en: publicImage("climate-en.webp"),
      ar: publicImage("climate-ar.webp"),
    },
    demoUrl: "https://climate-cities-demo.vercel.app/en/",
    repoUrl: "https://github.com/Bilal-Alqtrawi/climate-cities-demo",
  },
  {
    id: "alalia",
    titleKey: "projects.alalia.title",
    shortDescriptionKey: "projects.alalia.shortDescription",
    longDescriptionKey: "projects.alalia.longDescription",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn/UI",
      "Motion",
      "SEO / JSON-LD",
    ],
    image: publicImage("alalia-ar.webp"),
    imageByLocale: {
      en: publicImage("alalia-en.webp"),
      ar: publicImage("alalia-ar.webp"),
    },
    demoUrl: "https://alulialaw.com/",
  },
  {
    id: "qira",
    titleKey: "projects.qira.title",
    shortDescriptionKey: "projects.qira.shortDescription",
    longDescriptionKey: "projects.qira.longDescription",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Open Graph / Media Assets",
    ],
    image: publicImage("qira.webp"),
    imageByLocale: {
      en: publicImage("qira-en.webp"),
      ar: publicImage("qira-ar.webp"),
    },
    demoUrl: "https://www.qira.ltd",
  },
  {
    id: "nexvio",
    titleKey: "projects.nexvio.title",
    shortDescriptionKey: "projects.nexvio.shortDescription",
    longDescriptionKey: "projects.nexvio.longDescription",
    tech: [
      "React",
      "TypeScript",
      "3D Map Visualization",
      "Tailwind CSS",
      "Framer Motion",
      "Custom UI Themes",
    ],

    image: publicImage("nexvio.webp"),
    imageByLocale: {
      en: publicImage("nexvio-en.webp"),
      ar: publicImage("nexvio-ar.webp"),
    },
    demoUrl: "https://nexvio.ae/home",
  },
  {
    id: "moawen",
    titleKey: "projects.moawen.title",
    shortDescriptionKey: "projects.moawen.shortDescription",
    longDescriptionKey: "projects.moawen.longDescription",
    tech: [
      "Next.js",
      "React",
      "React Query",
      "Redux Toolkit",
      "MUI",
      "Tailwind CSS",
      "Shadcn/UI",
      "Framer Motion",
      "Zod",
      "React Hook Form",
      "Axios",
      "Vite",
    ],
    image: publicImage("moaawen.webp"),
    imageByLocale: {
      en: publicImage("moaawen-en.webp"),
      ar: publicImage("moaawen-ar.webp"),
    },
    demoUrl: "https://moawen.sa",
    dashboardUrl: "http://app.moawen.sa",
    authNote: "projects.moawen.notes",
  },
  {
    id: "arsl",
    titleKey: "projects.arsl.title",
    shortDescriptionKey: "projects.arsl.shortDescription",
    longDescriptionKey: "projects.arsl.longDescription",
    tech: [
      "Next.js",
      "MUI",
      "Prisma ORM",
      "Anthropic AI",
      "Stream Video SDK",
      "Socket.io",
      "Redux Toolkit",
      "NextAuth",
    ],
    image: publicImage("arsl-project.webp"),
    demoUrl: "https://admin.arsl-app.com",
    // authNote removed - no specific auth notes for this project
    // repoUrl: "https://your-masa-toys-url.com",
  },
  {
    id: "masa",
    titleKey: "projects.masa.title",
    shortDescriptionKey: "projects.masa.shortDescription",
    longDescriptionKey: "projects.masa.longDescription",
    tech: [
      "React",
      "Redux Toolkit",
      "React Router",
      "Axios",
      "Framer Motion",
      "Swiper",
      "React Hook Form",
    ],
    image: publicImage("masa-1.webp"),
    imageByLocale: {
      en: publicImage("masa-en.webp"),
      ar: publicImage("masa-ar.webp"),
    },
    demoUrl: "https://www.masatoys.com/home",
    // repoUrl: "https://github.com/Masa-Store/app-frontend",
  },
  {
    id: "alghaith",
    titleKey: "projects.alghaith.title",
    shortDescriptionKey: "projects.alghaith.shortDescription",
    longDescriptionKey: "projects.alghaith.longDescription",
    tech: ["Next.js", "Tailwind CSS", "Shadcn/UI", "SSR/SSG", "Server Actions"],
    image: publicImage("alghaith.webp"),
    imageByLocale: {
      en: publicImage("alghaith-en.webp"),
      ar: publicImage("alghaith-ar.webp"),
    },
    demoUrl: "https://gkl.sa",
    // repoUrl: "https://your-masa-toys-url.com",
  },
  {
    id: "wsl",
    titleKey: "projects.wsl.title",
    shortDescriptionKey: "projects.wsl.shortDescription",
    longDescriptionKey: "projects.wsl.longDescription",
    tech: [
      "React",
      "Supabase",
      "Tailwind CSS v4",
      "React Hook Form",
      "Framer Motion",
      "Excel Export",
    ],
    image: publicImage("wsl.webp"),
    imageByLocale: {
      en: publicImage("wsl-en.webp"),
      ar: publicImage("wsl-ar.webp"),
    },
    demoUrl: "https://wsl-driver-form-page.vercel.app/",
    dashboardUrl: "https://wsl-dashboard.netlify.app/dashboard",
    authNote: "projects.wsl.notes",
  },
];
