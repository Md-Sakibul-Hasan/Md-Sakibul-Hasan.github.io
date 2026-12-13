export type ProjectCategory =
  | "All"
  | "Enterprise"
  | "Dashboard"
  | "Public Service"
  | "Real-Time";

export type ProjectAccent = "violet" | "fuchsia" | "indigo" | "purple";

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  platform: string | null;
  summary: string;
  highlights: string[];
  tech: string[];
  accent: ProjectAccent;
};

export const projectCategories: ProjectCategory[] = [
  "All",
  "Enterprise",
  "Dashboard",
  "Public Service",
  "Real-Time",
];

export const projects: Project[] = [
  {
    slug: "ebs",
    name: "Enterprise Business Solution",
    subtitle: "Enterprise CRM",
    category: "Enterprise",
    platform: "Google Play",
    summary:
      "Enterprise CRM with real-time data visualization, in-app voice calling, office location tracking, and push notifications.",
    highlights: [
      "Developed an enterprise CRM app with real-time data visualization, in-app voice calling, office location tracking, and push notifications.",
      "Implemented VoIP calling with Flutter CallKit and Socket.IO, including incoming call handling when the app is in the background.",
      "Built real-time location tracking using Geolocator, Google Maps, and Foreground Services for reliable background updates.",
      "Integrated Firebase Cloud Messaging for instant push notifications and used GetX for state management and dependency injection.",
      "Connected the app to REST APIs and managed Play Store releases, updates, and compliance.",
    ],
    tech: [
      "Flutter",
      "GetX",
      "Socket.IO",
      "Firebase",
      "Google Maps",
      "CallKit",
      "Geolocator",
    ],
    accent: "violet",
  },
  {
    slug: "insightdb",
    name: "InsightDb",
    subtitle: "Business Intelligence Dashboard",
    category: "Dashboard",
    platform: "Google Play",
    summary:
      "Business intelligence dashboard that unifies data from multiple systems and locations into a single view.",
    highlights: [
      "Contributed to a dashboard engine that unifies data from multiple systems and locations into a single view for mobile, desktop, and TV.",
      "Built interactive charts and KPI widgets so decision-makers can explore insights and track key metrics quickly.",
      "Designed responsive layouts that adapt across phone, tablet, and large-screen devices.",
      "Managed app state with Riverpod and integrated REST APIs with loading, error, and empty-state handling.",
      "Optimized data-heavy screens using caching and lazy loading for smooth performance.",
    ],
    tech: ["Flutter", "Riverpod", "REST APIs", "Responsive UI"],
    accent: "fuchsia",
  },
  {
    slug: "bsti",
    name: "BSTI App",
    subtitle: "Product Verification Platform",
    category: "Public Service",
    platform: "Google Play",
    summary:
      "Public product verification platform for scanning QR codes, viewing certificates, and reporting issues.",
    highlights: [
      "Built a public platform to verify BSTI-approved products by scanning QR codes, view certificates, and report issues.",
      "Implemented QR code scanning with instant product authenticity checks and certificate details.",
      "Developed an issue-reporting flow with form validation and REST API submission.",
      "Delivered a clean, user-friendly interface for the public, improving transparency and consumer trust across Bangladesh.",
      "Published and maintained the app on the Google Play Store.",
    ],
    tech: ["Flutter", "QR Scanning", "REST APIs"],
    accent: "indigo",
  },
  {
    slug: "aegis",
    name: "Aegis",
    subtitle: "Real-Time Chat Application",
    category: "Real-Time",
    platform: null,
    summary:
      "Real-time messaging app with user authentication, one-to-one chat, and audio/video calling.",
    highlights: [
      "Built a real-time messaging app with user authentication, one-to-one chat, and audio/video calling.",
      "Used Socket.IO for instant message delivery and live communication between users.",
      "Developed a PHP Laravel admin dashboard to manage users and backend operations.",
      "Designed the MySQL database schema and built RESTful APIs consumed by the Flutter client.",
      "Applied Repository pattern and structured architecture to keep the codebase clean and maintainable.",
    ],
    tech: ["Flutter", "Laravel", "MySQL", "Socket.IO", "REST APIs"],
    accent: "purple",
  },
];
