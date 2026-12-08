import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://shordindu.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shordindu development team — people who build",
  description:
    "Meet the Shordindu development team: frontend, full-stack, design and backend engineers building thoughtful products.",
  keywords: [
    "Shordindu",
    "development team",
    "portfolios",
    "frontend developer",
    "full-stack developer",
    "UI/UX designer",
  ],
  authors: [{ name: "Shordindu development team" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Shordindu development team",
    title: "Shordindu development team — people who build",
    description:
      "Meet the Shordindu development team: frontend, full-stack, design and backend engineers building thoughtful products.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Shordindu development team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shordindu development team",
    description:
      "Frontend, full-stack, design and backend engineers building thoughtful products.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
