import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* ================= METADATA ================= */
export const metadata: Metadata = {
  title: {
    default: "Visionary Leaders",
    template: "%s | Visionary Leaders",
  },

  description:
    "Visionary Leaders Magazine — Discover inspiring entrepreneurs, startup founders, global innovators, business leaders, and technology pioneers shaping the future.",

  keywords: [
    "Visionary Leaders",
    "Magazine",
    "Business",
    "Leadership",
    "Innovation",
    "Startups",
    "Technology",
    "Entrepreneurs",
    "Global Business",
    "CEO Interviews",
    "Future Trends",
  ],

  authors: [
    {
      name: "Visionary Leaders Editorial Team",
    },
  ],

  creator: "Visionary Leaders",

  openGraph: {
    title: "Visionary Leaders",
    description:
      "Global magazine covering leadership, innovation, startups, business intelligence, and future-defining entrepreneurs.",
    type: "website",
    locale: "en_US",
    siteName: "Visionary Leaders",
  },

  twitter: {
    card: "summary_large_image",
    title: "Visionary Leaders",
    description:
      "Leadership stories, startup insights, innovation breakthroughs, and global business intelligence.",
  },
};

/* ================= ROOT LAYOUT ================= */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Mobile responsiveness fix (important for SEO + UI) */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>

      <body className="app-body">
        <ThemeProvider>
          <main className="app-wrapper">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}