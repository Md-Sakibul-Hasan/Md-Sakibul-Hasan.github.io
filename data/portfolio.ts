export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type SkillIcon =
  | "smartphone"
  | "layers"
  | "sparkles"
  | "cpu"
  | "radio"
  | "server"
  | "database"
  | "gauge"
  | "flask"
  | "bot"
  | "wrench";

export type SkillGroup = {
  title: string;
  icon: SkillIcon;
  skills: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  current: boolean;
  highlights: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  year: string;
  grade: string;
};

export type ContactIcon = "mail" | "phone" | "map-pin";

export type ContactLink = {
  label: string;
  value: string;
  href?: string;
  icon: ContactIcon;
};

export const profile = {
  name: "Md Sakibul Hasan",
  firstName: "Md Sakibul",
  lastName: "Hasan",
  role: "Flutter Developer",
  headline: "Building scalable, high-performance mobile apps with Flutter.",
  summary:
    "Flutter Developer with 2.5+ years of experience building scalable, high-performance mobile applications using Flutter, Firebase, and RESTful APIs. Skilled in state management (GetX, Riverpod), real-time features, and translating Figma designs into clean UI. Also experienced in PHP/Laravel backend development and admin dashboards. Proven record of publishing and maintaining apps on the Google Play Store and Apple App Store, including submissions, updates, and store compliance.",
  location: "Nikunjo 2, Khilkhet, Dhaka, Bangladesh",
  email: "mdsakibulhasan305@gmail.com",
  phone: "+880 1700-891596",
  phoneHref: "+8801700891596",
  initials: "MH",
  avatarUrl: "/images/profile.png",
  resumeUrl: "/Md_Sakibul_Hasan_Resume.pdf",
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const stats: Stat[] = [
  { value: "2.5+", label: "Years of experience" },
  { value: "4", label: "Featured projects" },
  { value: "2", label: "App store platforms" },
];

export const heroTechnologies = [
  "Flutter",
  "Dart",
  "GetX",
  "Riverpod",
  "Firebase",
  "Laravel",
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobile Development",
    icon: "smartphone",
    skills: [
      "Flutter",
      "Dart",
      "GetX",
      "Riverpod",
      "Flutter Modules",
      "Method Channels",
    ],
  },
  {
    title: "Flutter Architecture",
    icon: "layers",
    skills: [
      "Clean Architecture",
      "MVVM / MVC",
      "Repository Pattern",
      "Dependency Injection",
    ],
  },
  {
    title: "Flutter Concepts",
    icon: "sparkles",
    skills: [
      "Custom Widgets",
      "Animations",
      "Responsive UI",
      "Theming",
      "Localization (Multi-language)",
      "Deep Linking",
    ],
  },
  {
    title: "Native & Device Integrations",
    icon: "cpu",
    skills: [
      "CallKit (Incoming Calls)",
      "Foreground Services",
      "Google Maps",
      "Geolocator",
      "Push Notifications",
    ],
  },
  {
    title: "Real-Time & Networking",
    icon: "radio",
    skills: [
      "Socket.IO",
      "RESTful APIs",
      "Firebase Cloud Messaging",
    ],
  },
  {
    title: "Backend",
    icon: "server",
    skills: [
      "PHP",
      "Laravel",
      "Node.js (basic)",
      "Firebase (Auth, Firestore, Storage, Realtime Database)",
    ],
  },
  {
    title: "Databases",
    icon: "database",
    skills: [
      "MySQL",
      "Hive",
      "Sqflite",
      "Firebase Realtime Database",
    ],
  },
  {
    title: "Performance",
    icon: "gauge",
    skills: [
      "Lazy Loading",
      "Caching",
      "Image Optimization",
      "Memory Management",
    ],
  },
  {
    title: "Testing & Release",
    icon: "flask",
    skills: [
      "Unit / Widget Testing",
      "Firebase Crashlytics",
      "App Signing",
      "CI/CD",
      "Google Play Console",
      "App Store Connect",
    ],
  },
  {
    title: "AI-Assisted Development",
    icon: "bot",
    skills: ["Cursor", "OpenCode", "Google Antigravity"],
  },
  {
    title: "Tools & Version Control",
    icon: "wrench",
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "Android Studio",
      "VS Code",
      "Postman",
      "Figma",
      "Firebase Console",
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Flutter Developer",
    company: "Business Automation",
    period: "March 2024 – Present",
    current: true,
    highlights: [
      "Design and develop scalable, enterprise-grade mobile applications using Flutter, GetX, and Riverpod.",
      "Built real-time features including voice calling, live data visualization, office location tracking, and push notifications.",
      "Integrate REST APIs, Socket.IO, and Firebase services across multiple production apps.",
      "Publish and maintain apps on the Google Play Store and Apple App Store, managing releases, updates, and compliance.",
      "Collaborate with UI/UX designers, backend developers, and QA teams to deliver features on schedule.",
    ],
  },
  {
    role: "Flutter Intern",
    company: "Business Automation",
    period: "December 2023 – February 2024",
    current: false,
    highlights: [
      "Implemented UI screens and integrated REST APIs under senior developer guidance.",
      "Gained hands-on experience with Flutter workflows, Git-based collaboration, and the app development lifecycle.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Varendra University",
    year: "2023",
    grade: "GPA: 3.14 / 4.00",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Sarda Govt. College",
    year: "2018",
    grade: "GPA: 3.83 / 5.00",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Khanjanpur High School, Joypurhat",
    year: "2016",
    grade: "GPA: 5.00 / 5.00",
  },
];

export const keyStrengths: string[] = [
  "End-to-end delivery: from Flutter UI and API integration to Laravel backend, admin dashboards, and store release.",
  "Strong collaboration with UI/UX, backend, and QA teams in an enterprise environment.",
  "Quick learner who uses modern AI-assisted tools (Cursor, OpenCode, Antigravity) to improve productivity and code quality.",
];

export const quickFacts: { label: string; value: string }[] = [
  { label: "Focus", value: "Flutter · Firebase · REST APIs" },
  { label: "Based in", value: "Dhaka, Bangladesh" },
  { label: "Education", value: "B.Sc. in CSE, 2023" },
  { label: "Backend", value: "PHP · Laravel · Node.js (basic)" },
];

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: "mail",
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    icon: "phone",
  },
  {
    label: "Location",
    value: profile.location,
    icon: "map-pin",
  },
];
