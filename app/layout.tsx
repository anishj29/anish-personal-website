import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// Fonts are self-hosted so builds never depend on Google Fonts being reachable.
const newsreader = localFont({
  src: "./fonts/Newsreader-latin.woff2",
  weight: "300 500",
  adjustFontFallback: "Times New Roman",
  variable: "--font-newsreader",
  display: "swap",
});

const plexSans = localFont({
  src: "./fonts/IBMPlexSans-latin.woff2",
  weight: "300 500",
  variable: "--font-plex-sans",
  display: "swap",
});

const title = "Anish Jha — Software Engineer";
const description =
  "Full-stack software engineer and Rutgers Computer Science student. Experience at Wells Fargo, PSEG, and more.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.anishjha.dev"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Anish Jha", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${plexSans.variable}`}>
      <head>
        <link
          rel="preconnect"
          href="https://anish-jha-personal-site.s3.us-east-1.amazonaws.com"
        />
        <link
          rel="dns-prefetch"
          href="https://anish-jha-personal-site.s3.us-east-1.amazonaws.com"
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
