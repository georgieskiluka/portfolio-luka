// All of the site's text, links and photos live in this file.
// To add a photo, put the image in /public and set the matching `photo` field,
// for example: photo: "/photos/portrait.jpg". Empty slots show a placeholder.
import type { IconType } from "react-icons";
import {
  PiEnvelopeSimpleDuotone,
  PiGithubLogoDuotone,
  PiInstagramLogoDuotone,
  PiLinkedinLogoDuotone,
} from "react-icons/pi";
import {
  SiClaude,
  SiCss,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiUnity,
} from "react-icons/si";

export const heroTagline = "SO NE TI E JASNO??";

export const about: {
  name: string;
  subtitle: string;
  bio: string;
  photo?: string;
} = {
  name: "Luka Georgieski",
  subtitle:
    "CS student from Macedonia, studying in Slovenia, working from anywhere",
  bio: "I like whiskey, Formula 1 and League of Legends, but if you're thinking about hiring me, I invite you to keep scrolling. It's nice to meet you!",
  photo: "/photos/about.jpg",
};

export type ExperienceItem = {
  /** Position on the timeline, as a decimal year (2025.5 is mid-2025). */
  date: number;
  label: string;
  sub: string;
  title: string;
  meta: string;
  peek: string;
  detail: string;
  photo?: string;
};

export const experience: ExperienceItem[] = [
  {
    date: 2025.5,
    label: "IAESTE LC Koper",
    sub: "President · 2025–Present",
    title: "IAESTE LC Koper — President",
    meta: "2025–Present",
    peek: "Leading the IAESTE Local Committee in Koper.",
    detail:
      "IAESTE places students in paid technical internships abroad. As president of the Koper local committee I run the committee itself, its people, partners and events at the University of Primorska.",
    photo: "/photos/exp-iaeste.jpg",
  },
  {
    date: 2025.78,
    label: "Google Developer Group",
    sub: "Event Coordinator · 2025–Present",
    title:
      "Google Developer Group, University of Primorska — Event Coordinator",
    meta: "2025–Present",
    peek: "Event coordinator for my university’s Google Developer Group.",
    detail:
      "Planning and running the group’s tech events on campus. I come up with the events and coordinate my team to ensure their realisation. We organise everything from talks and workshops to large scale hackathons for students at the University of Primorska.",
    photo: "/photos/exp-gdg.jpg",
  },
  {
    date: 2026.3,
    label: "FAMNIT Hackathon 2026",
    sub: "2nd Place · Sea Oasis",
    title: "FAMNIT Hackathon 2026 — 2nd Place",
    meta: "Sea Oasis Visibility Forecast",
    peek: "Second place with an underwater-visibility forecast.",
    detail:
      "For this hackathon I learned from my mistakes and improved on what was lacking since my previous appearance and the result speaks for itself. Our team designed an underwater visibility forecast system, which uses a water clarity sensor I personally designed, to provide marine biologists and researchers with optimal timeframes for underwater exploration at a certain location.",
    photo: "/photos/exp-hack26.jpg",
  },
  {
    date: 2025.25,
    label: "FAMNIT Hackathon 2025",
    sub: "Participant · First hackathon",
    title: "FAMNIT Hackathon 2025 — Participant",
    meta: "My very first hackathon.",
    peek: "",
    detail:
      "This was the first time I got to experience and learn how to work on a project as a team. Despite our inexperience, our team managed to design a berth management system for organising container ships in their respective berths at the port of Koper. Our team received praise from the judges and all of the other teams for being the youngest team at the hackathon and for what we managed to achieve with very little experience.",
    photo: "/photos/exp-hack25.jpg",
  },
  {
    date: 2026.84,
    label: "NASA Space Apps Challenge",
    sub: "Local Impact Award · Valencia",
    title: "NASA Space Apps Challenge 2026, Local Impact Award",
    meta: "Through the Clouds",
    peek: "",
    detail:
      "One of my most memorable experiences while on my Erasmus exchange in Valencia, Spain. I competed in the biggest global hackathon that exists and walked out a (local) winner. The NASA Space Apps Challenge happens simultaneously in nearly 600 different cities and brings in contestants from over 190 different countries. In 48 hours our team managed to produce a flood prediction model which predicts where water will flow and which streets in Valencia it would cover in the case of a flood. We had the opportunity to use data from NASA-ISRO’s newest NISAR satellite, which had never previously been available to the public at this scale. Our project moved on to the global judging...",
    photo: "/photos/exp-nasa.jpg",
  },
];

export type Project = {
  title: string;
  sub: string;
  desc: string;
  tags: string[];
  points: string[];
  links: { label: string; href: string }[];
  photo?: string;
};

export const projects: Project[] = [
  {
    title: "Java Web Crawler",
    sub: "Sequential vs. Multithreaded vs. Distributed",
    desc: "A Java web crawler built in three versions to demonstrate the real-world performance gains of parallel and distributed computing.",
    tags: ["Java", "MPJ (MPI for Java)"],
    points: [
      "Sequential version: single-threaded baseline for comparison",
      "Multithreaded version: configurable thread count using a master-worker task distribution model",
      "Distributed version: uses Java MPJ (MPI for Java) to simulate multiple machines coordinating as workers under a single master",
    ],
    links: [
      {
        label: "Multithreaded ↗",
        href: "https://github.com/georgieskiluka/Web-Crawler-Multithreaded",
      },
      {
        label: "Distributed ↗",
        href: "https://github.com/georgieskiluka/Web-Crawler-Distributed",
      },
    ],
    photo: "/photos/project-1.webp",
  },
  {
    title: "LetoCroatia",
    sub: "Seasonal Job Platform",
    desc: "A CRUD platform connecting seasonal employers in Croatia with job seekers, pairing every listing with housing and the legal documentation required to work.",
    tags: ["JavaScript", "HTML", "CSS", "MySQL (phpMyAdmin)"],
    points: [
      "Employers can only publish a listing once it has all three required pieces: the job offer, an apartment for the employee, and the legal documentation required for that role",
      "Employees must supply matching documentation to apply; employers then select among qualified applicants",
      "Developed and deployed remotely to the university's server, accessed via SSH",
    ],
    links: [
      {
        label: "Repo ↗",
        href: "https://github.com/georgieskiluka/Leto-Croatia",
      },
    ],
    photo: "/photos/project-2.webp",
  },
  {
    title: "Sea Oasis Visibility Forecast",
    sub: "FAMNIT Hackathon 2026, 2nd Place",
    desc: "Built for YouSea, a marine-conservation organization, to predict underwater visibility before their reef-monitoring expeditions, each of which costs real time and money when visibility turns out too poor to record.",
    tags: ["React", "FastAPI", "Python", "Node.js"],
    points: [
      "ML model predicts water clarity at a given location and time using weather, tide, wind, and moon data",
      "Built a custom solar-powered sensor prototype (turbidity sensor, wave and weather sensors) to validate the model's predictions against real conditions",
      "React frontend, FastAPI backend",
    ],
    links: [
      {
        label: "Repo ↗",
        href: "https://github.com/VukIG/famnit_hackathon2026",
      },
    ],
    photo: "/photos/project-3.webp",
  },
  {
    title: "Formula 1 AR Race Simulator",
    sub: "",
    desc: "An iOS augmented-reality app that lets you pick an F1 team and driver and follow a simulated race overlaid on the real world.",
    tags: ["Unity", "C#", "ARKit (via AR Foundation)"],
    points: [
      "Race simulation driven by real per-driver stat fields: speed, cornering, reliability",
      "Owned the UI, data, and audio layers within a team codebase",
    ],
    links: [
      {
        label: "Repo ↗",
        href: "https://gitlab.com/ilijachrchev-group/f1-ar",
      },
    ],
    photo: "/photos/project-4.webp",
  },
  {
    title: "Through the Clouds",
    sub: "NASA Space Apps Challenge 2026, Local Impact Award",
    desc: "A flood model we built from scratch in 48 hours that predicts which streets and areas of Valencia will go under water, checked against what NASA-ISRO’s new NISAR satellite actually saw.",
    tags: [
      "Python",
      "PyTorch",
      "LightGBM",
      "Next.js",
      "TypeScript",
      "MapLibre",
    ],
    points: [
      "Trained on earlier Sentinel-1 and Sentinel-2 imagery together with Copernicus weather data to learn how water spreads during a flood",
      "Predictions validated against NISAR, whose L-band radar sees water through clouds and vegetation better than any of the earlier satellites",
      "Python pipeline turns the radar data into lightweight maps served by a Next.js and MapLibre web app",
    ],
    links: [
      {
        label: "Repo ↗",
        href: "https://github.com/ilijachrchev/synthetic-aperture-radar",
      },
      {
        label: "Paper ↗",
        href: "https://dancing-with-the-sars-liard.vercel.app/paper.pdf",
      },
      {
        label: "Website ↗",
        href: "https://dancing-with-the-sars-liard.vercel.app/",
      },
    ],
    photo: "/photos/project-5.webp",
  },
];

/** Use `{ ph: true }` for a "Coming soon" card. */
export type Certification = {
  ph?: boolean;
  title?: string;
  issuer?: string;
  date?: string;
  extra?: string;
  href?: string;
};

export const certifications: Certification[] = [
  {
    title: "MATLAB Onramp",
    issuer: "MathWorks (Training Services)",
    date: "Completed September 17, 2026",
    href: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=60a66a55-da92-4bb4-b0a4-d3337030227f&",
  },
  {
    title: "High-Performance Leadership: Lessons from Formula 1",
    issuer: "Santander (Open Academy)",
    date: "Completed September 11, 2025",
    extra: "8 Hours · 2 Modules · Credential ID: OA-2025-0911001703391",
  },
  { ph: true },
  { ph: true },
  { ph: true },
];

export const tools: { name: string; icons: IconType[] }[] = [
  { name: "Java", icons: [SiOpenjdk] },
  { name: "JavaScript", icons: [SiJavascript] },
  { name: "TypeScript", icons: [SiTypescript] },
  { name: "Python", icons: [SiPython] },
  { name: "C#", icons: [] },
  { name: "HTML/CSS", icons: [SiHtml5, SiCss] },
  { name: "React", icons: [SiReact] },
  { name: "Next.js", icons: [SiNextdotjs] },
  { name: "Tailwind CSS", icons: [SiTailwindcss] },
  { name: "FastAPI", icons: [SiFastapi] },
  { name: "Node.js", icons: [SiNodedotjs] },
  { name: "Unity", icons: [SiUnity] },
  { name: "Git/GitHub", icons: [SiGit, SiGithub] },
  { name: "MySQL", icons: [SiMysql] },
  { name: "ARKit (AR Foundation)", icons: [] },
  { name: "MPJ (MPI for Java)", icons: [] },
  { name: "Claude Code", icons: [SiClaude] },
];

/** A card stays blank until it has a quote. */
export type Endorsement = {
  quote?: string;
  name?: string;
  role?: string;
  rating?: number;
};

export const endorsements: Endorsement[] = [{}, {}, {}, {}, {}];

/** Puts approved endorsements on the cards, in order. Unused cards stay blank. */
export function fillEndorsementCards(approved: Endorsement[] = []) {
  return endorsements.map((blank, i) => approved[i] ?? blank);
}

export const contactLinks: { label: string; href: string; icon: IconType }[] = [
  {
    label: "Email",
    href: "mailto:luka.georgieski@gmail.com",
    icon: PiEnvelopeSimpleDuotone,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/luka-georgieski-077582365/",
    icon: PiLinkedinLogoDuotone,
  },
  {
    label: "GitHub",
    href: "https://github.com/georgieskiluka",
    icon: PiGithubLogoDuotone,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/lukageorgieski/",
    icon: PiInstagramLogoDuotone,
  },
];
