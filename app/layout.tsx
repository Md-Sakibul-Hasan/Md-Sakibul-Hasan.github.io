import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BackgroundGlow } from "@/components/ui/BackgroundGlow";
import { profile } from "@/data/portfolio";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "Flutter Developer with 2.5+ years of experience building scalable, high-performance mobile applications with Flutter, Firebase, and REST APIs.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    "Md Sakibul Hasan",
    "Flutter Developer",
    "Flutter",
    "Dart",
    "Firebase",
    "GetX",
    "Riverpod",
    "Laravel",
    "Mobile App Developer",
    "Dhaka",
    "Bangladesh",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  applicationName: `${profile.name} Portfolio`,
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: `${profile.name} Portfolio`,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#07060d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <BackgroundGlow />
        <Navbar />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
