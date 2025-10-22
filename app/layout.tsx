import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, La_Belle_Aurore } from "next/font/google";
import "./globals.css";
import BackgroundMusic from './components/BackgroundMusic';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Hero and Headers font - Mr. Bedford style (using La Belle Aurore as closest match)
const laBelleAurore = La_Belle_Aurore({
  variable: "--font-la-belle-aurore",
  subsets: ["latin"],
  weight: ["400"],
});

// Body text font - Montserrat ExtraLight
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Marlon & Tin Wedding - June 15, 2026",
  description: "Join Marlon and Tin as they celebrate their love story! RSVP for their wedding on June 15, 2026. View event details, their story, and share in their special day.",
  keywords: "wedding, Lauren, Chris, June 2026, RSVP, celebration, love story",
  authors: [{ name: "Lauren & Chris" }],
  openGraph: {
    title: "Marlon & Tin Wedding - June 15, 2026",
    description: "Join us for our special day! RSVP and view all the wedding details.",
    type: "website",
    siteName: "Marlon & Tin Wedding",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marlon & Tin Wedding - June 15, 2026",
    description: "Join us for our special day! RSVP and view all the wedding details.",
  },
  robots: "index, follow",
};

export const viewport = "width=device-width, initial-scale=1";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Mr+Bedfort:wght@400&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${laBelleAurore.variable} ${montserrat.variable} antialiased`}
      >
        {children}
        <BackgroundMusic />
      </body>
    </html>
  );
}
