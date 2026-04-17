import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "eyusd. — Official Music",
    template: "%s | eyusd.",
  },
  description:
    "Official website of eyusd. — listen to hymn, passerby, memento, collapse, satanic mass, summertime sadness, hallucinations, crown, and glitter gun. Stream on Spotify, Apple Music, YouTube, Deezer, Tidal, and Amazon Music.",
  keywords: [
    "eyusd",
    "eyusd.",
    "eyusd music",
    "eyusd artist",
    "eyusd official",
    "eyusd spotify",
    "hymn eyusd",
    "passerby eyusd",
    "memento eyusd",
    "collapse eyusd",
    "music producer",
    "electronic music",
  ],
  authors: [{ name: "eyusd.", url: "https://eyusd.com" }],
  creator: "eyusd.",
  publisher: "eyusd.",
  metadataBase: new URL("https://eyusd.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "eyusd. — Music",
    description:
      "eyusd. — stream all tracks on Spotify, Apple Music, YouTube, and more.",
    url: "https://eyusd.com",
    siteName: "eyusd.",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "eyusd. — Music",
    description:
      "eyusd. — stream all tracks on Spotify, Apple Music, YouTube, and more.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {},
  category: "music",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
